<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    // List seluruh user (untuk admin)
    public function index()
    {
        // Jika ingin menambah pencarian atau paging, bisa pakai ->paginate($n)
        return User::select('id', 'name', 'email', 'role')->orderBy('name')->get();
    }

    // Update role user (untuk admin)
    public function updateRole(Request $request, $id)
    {
        $request->validate([
            'role' => ['required', Rule::in(['admin', 'penumpang'])],
        ]);

        $user = User::findOrFail($id);
        $user->role = $request->role;
        $user->save();

        return response()->json([
            'message' => 'Role pengguna berhasil diubah.',
            'user' => $user
        ]);
    }

    // (Opsional) Hapus user - Hanya admin
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'Pengguna dihapus']);
    }

    // (Opsional) Detail user
    public function show($id)
    {
        $user = User::select('id', 'name', 'email', 'role')->findOrFail($id);
        return $user;
    }
}
