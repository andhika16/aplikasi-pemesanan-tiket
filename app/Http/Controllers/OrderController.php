<?php
namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\TravelSchedule;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    // Booking tiket oleh user
    public function store(Request $request)
    {
        $request->validate([
            'travel_schedule_id' => 'required|exists:travel_schedules,id',
            'jumlah_tiket' => 'required|integer|in:1' // hanya bisa 1 tiket per booking
        ]);

        $schedule = TravelSchedule::find($request->travel_schedule_id);
        if ($schedule->kuota < $request->jumlah_tiket) {
            return response()->json(['message' => 'Kuota tidak mencukupi.'], 400);
        }

        $schedule->kuota -= $request->jumlah_tiket;
        $schedule->save();

        $order = Order::create([
            'user_id' => Auth::id(),
            'travel_schedule_id' => $schedule->id,
            'jumlah_tiket' => $request->jumlah_tiket,
            'status_pembayaran' => 'pending'
        ]);

        return response()->json([
            'message' => 'Pemesanan berhasil',
            'data' => $order
        ]);
    }

    // List pesanan user
    public function index()
    {
        $orders = Order::with(['schedule', 'payment'])
            ->where('user_id', Auth::id())
            ->get();

        return $orders;
    }

    // Edit order: ganti jadwal travel (hanya jika belum lunas!)
    public function update(Request $request, $id)
    {
        $order = Order::where('user_id', Auth::id())
            ->whereNotIn('status_pembayaran', ['completed'])
            ->findOrFail($id);

        $request->validate([
            'travel_schedule_id' => 'required|exists:travel_schedules,id'
        ]);

        $newSchedule = TravelSchedule::find($request->travel_schedule_id);
        if (!$newSchedule || $newSchedule->kuota < $order->jumlah_tiket) {
            return response()->json(['message' => 'Kuota tidak mencukupi di jadwal baru.'], 400);
        }

        // Kembalikan kuota jadwal lama
        $oldSchedule = $order->schedule;
        if ($oldSchedule) {
            $oldSchedule->kuota += $order->jumlah_tiket;
            $oldSchedule->save();
        }
        $newSchedule->kuota -= $order->jumlah_tiket;
        $newSchedule->save();

        $order->travel_schedule_id = $newSchedule->id;
        $order->save();

        return response()->json([
            'message' => 'Jadwal pesanan berhasil diupdate.',
            'data' => $order
        ]);
    }

    // Hapus pesanan (hanya jika belum lunas!)
    public function destroy($id)
    {
        $order = Order::where('user_id', Auth::id())
            ->whereNotIn('status_pembayaran', ['completed'])
            ->findOrFail($id);

        // Kembalikan kuota jadwal
        $schedule = $order->schedule;
        if ($schedule) {
            $schedule->kuota += $order->jumlah_tiket;
            $schedule->save();
        }
        $order->delete();

        return response()->json(['message' => 'Pesanan berhasil dihapus.']);
    }

    // List semua pesanan untuk admin
    public function adminIndex()
    {
        $orders = Order::with(['user', 'schedule', 'payment'])
            ->orderByDesc('id')
            ->get();

        return $orders;
    }

    // Konfirmasi pembayaran oleh penumpang
    public function paymentConfirm(Request $request, $orderId)
    {
        $order = Order::where('user_id', Auth::id())->findOrFail($orderId);
        $request->validate([
            'payment_method' => 'required|string',
            'payment_proof' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048'
        ]);

        $proof = null;
        if ($request->hasFile('payment_proof')) {
            $proof = $request->file('payment_proof')->store('bukti-transfer', 'public');
        }

        $payment = Payment::create([
            'order_id' => $order->id,

            'metode_pembayaran' => $request->payment_method,
            'status' => 'menunggu_konfirmasi',
            'bukti_transfer' => $proof,
        ]);

        $order->status_pembayaran = 'menunggu_konfirmasi';
        $order->save();

        return response()->json([
            'message' => 'Pembayaran dikirim, silakan tunggu konfirmasi admin.',
            'data' => $payment
        ]);
    }

    // Ambil invoice pesanan
    // di OrderController.php
public function invoice($orderId)
{
    $order = Order::with(['payment', 'schedule', 'user'])->findOrFail($orderId);
    // Contoh data invoice sederhana
    $invoice = [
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
    return response()->json(['invoice' => $invoice]);
}

}
