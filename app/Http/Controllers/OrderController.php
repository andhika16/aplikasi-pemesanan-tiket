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
            'jumlah_tiket' => 'required|integer|min:1'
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

    // List pesanan user (penumpang)
    public function index()
    {
        $orders = Order::with(['schedule', 'payment'])
            ->where('user_id', Auth::id())
            ->get();

        return $orders;
    }

    // List semua pesanan (untuk admin)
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
        'payment_proof' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
    ]);

    $proof = null;
    if ($request->hasFile('payment_proof')) {
        $proof = $request->file('payment_proof')->store('bukti-transfer', 'public');
    }

    $payment = Payment::create([
        'order_id' => $order->id,
        'amount' => $order->jumlah_tiket * $order->schedule->harga,
        'method' => $request->payment_method,
        'status' => 'waiting',
        'proof' => $proof,
    ]);

    $order->status_pembayaran = 'menunggu_konfirmasi';
    $order->save();

    return response()->json([
        'message' => 'Pembayaran dikirim, silakan tunggu konfirmasi admin.',
        'data' => $payment
    ]);
}


    // Ambil invoice pesanan
    public function invoice($orderId)
    {
        $order = Order::with(['schedule', 'payment', 'user'])
            ->where('user_id', Auth::id())
            ->findOrFail($orderId);

        if ($order->status_pembayaran !== 'completed') {
            return response()->json([
                'message' => 'Invoice hanya tersedia untuk pesanan yang telah dibayar'
            ], 403);
        }

        return response()->json([
            'invoice' => [
                'order_id' => $order->id,
                'user' => $order->user->name,
                'tujuan' => $order->schedule->tujuan,
                'tanggal_berangkat' => $order->schedule->tanggal_berangkat,
                'jumlah_tiket' => $order->jumlah_tiket,
                'total_bayar' => $order->jumlah_tiket * $order->schedule->harga,
                'waktu_pesan' => $order->created_at,
                // tambahkan info pembayaran jika perlu
            ]
        ]);
    }
}
