<?php
namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    // User upload bukti transfer: otomatis terkonfirmasi!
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

        // Create payment: langsung status 'berhasil'
        $payment = Payment::create([
            'order_id'           => $request->order_id,
            'metode_pembayaran'  => $request->metode_pembayaran,
            'bukti_transfer'     => $path,
            'status'             => 'berhasil', // langsung berhasil, enum di migration harus ada!
        ]);

        // Update order: langsung jadi 'lunas'
        $order = Order::find($request->order_id);
        if ($order) {
            $order->status_pembayaran = 'lunas'; // enum di migration orders harus ada!
            $order->save();
        }

        return response()->json([
            'message' => 'Bukti pembayaran terkirim & otomatis terkonfirmasi.',
            'data'    => $payment
        ]);
    }

    // Fungsi admin konfirmasi pembayaran bisa dipakai untuk kebutuhan manual, atau di-nonaktifkan jika tidak dipakai lagi
    public function confirm($id)
    {
        $payment = Payment::findOrFail($id);
        $payment->status = 'berhasil';
        $payment->save();

        if ($payment->order) {
            $payment->order->update([
                'status_pembayaran' => 'lunas'
            ]);
        }
        return response()->json(['message' => 'Pembayaran dikonfirmasi.']);
    }
}
