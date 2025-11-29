<?php

namespace App\Services;

use App\Models\Order;
use App\Models\TravelSchedule;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class OrderService
{
    /**
     * Create a new order
     *
     * @param User $user
     * @param array $data
     * @return Order
     * @throws \Exception
     */
    public function createOrder(User $user, array $data): Order
    {
        return DB::transaction(function () use ($user, $data) {
            $schedule = TravelSchedule::findOrFail($data['travel_schedule_id']);

            // Check quota availability
            if ($schedule->kuota < $data['jumlah_tiket']) {
                throw new \Exception('Kuota tidak mencukupi.');
            }

            // Decrease quota
            $schedule->kuota -= $data['jumlah_tiket'];
            $schedule->save();

            // Create order
            $order = Order::create([
                'user_id' => $user->id,
                'travel_schedule_id' => $schedule->id,
                'jumlah_tiket' => $data['jumlah_tiket'],
                'status_pembayaran' => 'pending'
            ]);

            return $order;
        });
    }

    /**
     * Update order schedule
     *
     * @param Order $order
     * @param array $data
     * @return Order
     * @throws \Exception
     */
    public function updateOrder(Order $order, array $data): Order
    {
        return DB::transaction(function () use ($order, $data) {
            // Only allow update if not completed
            if (in_array($order->status_pembayaran, ['completed', 'lunas'])) {
                throw new \Exception('Tidak dapat mengubah pesanan yang sudah lunas.');
            }

            $newSchedule = TravelSchedule::findOrFail($data['travel_schedule_id']);

            // Check quota availability
            if ($newSchedule->kuota < $order->jumlah_tiket) {
                throw new \Exception('Kuota tidak mencukupi di jadwal baru.');
            }

            // Return quota to old schedule
            $oldSchedule = $order->schedule;
            if ($oldSchedule) {
                $oldSchedule->kuota += $order->jumlah_tiket;
                $oldSchedule->save();
            }

            // Decrease quota from new schedule
            $newSchedule->kuota -= $order->jumlah_tiket;
            $newSchedule->save();

            // Update order
            $order->travel_schedule_id = $newSchedule->id;
            $order->save();

            return $order->fresh();
        });
    }

    /**
     * Delete an order
     *
     * @param Order $order
     * @return void
     * @throws \Exception
     */
    public function deleteOrder(Order $order): void
    {
        DB::transaction(function () use ($order) {
            // Only allow delete if not completed
            if (in_array($order->status_pembayaran, ['completed', 'lunas'])) {
                throw new \Exception('Tidak dapat menghapus pesanan yang sudah lunas.');
            }

            // Return quota to schedule
            $schedule = $order->schedule;
            if ($schedule) {
                $schedule->kuota += $order->jumlah_tiket;
                $schedule->save();
            }

            $order->delete();
        });
    }

    /**
     * Get user's orders
     *
     * @param User $user
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getUserOrders(User $user)
    {
        return Order::with(['schedule', 'payment'])
            ->where('user_id', $user->id)
            ->orderByDesc('id')
            ->get();
    }

    /**
     * Get all orders (admin)
     *
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getAllOrders()
    {
        return Order::with(['user', 'schedule', 'payment'])
            ->orderByDesc('id')
            ->get();
    }

    /**
     * Generate invoice data for order
     *
     * @param Order $order
     * @return array
     */
    public function generateInvoice(Order $order): array
    {
        $order->load(['payment', 'schedule', 'user']);

        return [
            'No. Invoice' => 'INV-' . str_pad($order->id, 5, '0', STR_PAD_LEFT),
            'Nama Pemesan' => $order->user->name,
            'Email' => $order->user->email,
            'Tujuan' => $order->schedule->tujuan,
            'Tanggal Berangkat' => $order->schedule->tanggal_berangkat,
            'Jam Berangkat' => $order->schedule->jam_berangkat,
            'Jumlah Tiket' => $order->jumlah_tiket,
            'Metode Pembayaran' => optional($order->payment)->metode_pembayaran ?? '-',
            'Status Pembayaran' => $order->status_pembayaran,
            'Harga Tiket' => 'Rp ' . number_format($order->schedule->harga, 0, ',', '.'),
            'Total Bayar' => 'Rp ' . number_format($order->jumlah_tiket * $order->schedule->harga, 0, ',', '.')
        ];
    }
}
