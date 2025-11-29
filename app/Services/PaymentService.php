<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Payment;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\UploadedFile;

class PaymentService
{
    /**
     * Submit payment for order
     *
     * @param Order $order
     * @param array $data
     * @return Payment
     * @throws \Exception
     */
    public function submitPayment(Order $order, array $data): Payment
    {
        return DB::transaction(function () use ($order, $data) {
            // Check if order already has payment
            if ($order->payment) {
                throw new \Exception('Pembayaran sudah pernah disubmit untuk pesanan ini.');
            }

            // Handle file upload
            $proofPath = null;
            if (isset($data['payment_proof']) && $data['payment_proof'] instanceof UploadedFile) {
                $proofPath = $data['payment_proof']->store('bukti-transfer', 'public');
            }

            // Create payment record
            $payment = Payment::create([
                'order_id' => $order->id,
                'metode_pembayaran' => $data['payment_method'],
                'status' => 'menunggu_konfirmasi',
                'bukti_transfer' => $proofPath,
            ]);

            // Update order status
            $order->status_pembayaran = 'menunggu_konfirmasi';
            $order->save();

            return $payment;
        });
    }

    /**
     * Confirm payment (admin only)
     *
     * @param Payment $payment
     * @return Payment
     */
    public function confirmPayment(Payment $payment): Payment
    {
        return DB::transaction(function () use ($payment) {
            $payment->status = 'berhasil';
            $payment->save();

            // Update order status
            $order = $payment->order;
            $order->status_pembayaran = 'lunas';
            $order->save();

            return $payment;
        });
    }

    /**
     * Reject payment (admin only)
     *
     * @param Payment $payment
     * @param string|null $reason
     * @return Payment
     */
    public function rejectPayment(Payment $payment, ?string $reason = null): Payment
    {
        return DB::transaction(function () use ($payment, $reason) {
            $payment->status = 'gagal';
            $payment->keterangan = $reason;
            $payment->save();

            // Update order status back to pending
            $order = $payment->order;
            $order->status_pembayaran = 'pending';
            $order->save();

            return $payment;
        });
    }

    /**
     * Get all pending payments (admin)
     *
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function getPendingPayments()
    {
        return Payment::with(['order.user', 'order.schedule'])
            ->where('status', 'menunggu_konfirmasi')
            ->orderByDesc('created_at')
            ->get();
    }
}
