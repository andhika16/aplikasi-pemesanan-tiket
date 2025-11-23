<?php
namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    // User upload bukti transfer
    public function store(Request $request)
    {
        $request->validate([
            'order_id' => 'required|exists:orders,id',
            'metode_pembayaran' => 'required|string',
            'bukti_transfer' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048'
        ]);

        $path = null;

        if ($request->hasFile('bukti_transfer')) {
            $path = $request->file('bukti_transfer')->store('bukti-transfer', 'public');
        }

        $payment = Payment::create([
            'order_id' => $request->order_id,
            'metode_pembayaran' => $request->metode_pembayaran,
            'bukti_transfer' => $path,
            'status' => 'waiting' // Gunakan status konsisten (waiting)
        ]);

        // opsional: update status pembayaran di order
        $order = Order::find($request->order_id);
        if ($order) {
            $order->status_pembayaran = 'menunggu_konfirmasi';
            $order->save();
        }

        return response()->json([
            'message' => 'Bukti pembayaran berhasil dikirim.',
            'data' => $payment
        ]);
    }

    // Admin konfirmasi pembayaran
    public function confirm($id)
    {
        $payment = Payment::findOrFail($id);
        $payment->status = 'completed';
        $payment->save();

        // Ubah status order
        if ($payment->order) {
            $payment->order->update([
                'status_pembayaran' => 'completed'
            ]);
        }

        return response()->json(['message' => 'Pembayaran dikonfirmasi.']);
    }
}
