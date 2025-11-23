<?php
namespace App\Http\Controllers;

use App\Models\TravelSchedule;
use Illuminate\Http\Request;

class TravelScheduleController extends Controller
{
    // List jadwal (untuk user/guest)
    public function index()
    {
        return TravelSchedule::orderBy('tanggal_berangkat', 'ASC')->get();
    }
public function adminIndex(Request $request)
{
    // Untuk laporan, relasi orders dan relasi user (penumpang)
    return TravelSchedule::with(['orders.user'])->get();
}

    // Detail jadwal (untuk halaman booking)
    public function show($id)
    {
        $schedule = TravelSchedule::find($id);

        if (!$schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan'
            ], 404);
        }

        return response()->json($schedule);
    }

    // Admin tambah jadwal
    public function store(Request $request)
    {
        $request->validate([
            'tujuan' => 'required',
            'tanggal_berangkat' => 'required|date',
            'jam_berangkat' => 'required',
            'kuota' => 'required|integer',
            'harga' => 'required|integer',
        ]);

        $schedule = TravelSchedule::create($request->all());

        return response()->json([
            'message' => 'Jadwal berhasil dibuat.',
            'data' => $schedule
        ]);
    }

    // Admin update jadwal
    public function update(Request $request, $id)
    {
        $schedule = TravelSchedule::findOrFail($id);
        $schedule->update($request->all());

        return response()->json([
            'message' => 'Jadwal berhasil diperbarui.',
            'data' => $schedule
        ]);
    }

    // Admin hapus jadwal
    public function destroy($id)
    {
        $schedule = TravelSchedule::findOrFail($id);
        $schedule->delete();

        return response()->json(['message' => 'Jadwal dihapus']);
    }
}
