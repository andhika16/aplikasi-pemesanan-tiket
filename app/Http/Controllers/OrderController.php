<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\TravelSchedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    // User memesan tiket
    public function store(Request $request)
    {
        $request->validate([
            'travel_schedule_id' => 'required|exists:travel_schedules,id',
            'jumlah_tiket' => 'required|integer|min:1'
        ]);

        $schedule = TravelSchedule::find($request->travel_schedule_id);

        // Cek kuota
        if ($schedule->kuota < $request->jumlah_tiket) {
            return response()->json([
                'message' => 'Kuota tidak mencukupi.'
            ], 400);
        }

        // Kurangi kuota
        $schedule->kuota -= $request->jumlah_tiket;
        $schedule->save();

        // Buat pesanan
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
        $orders = Order::with(['schedule'])
            ->where('user_id', Auth::id())
            ->get();

        return $orders;
    }
}
