<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // Data user yang sedang login
    public function me(Request $request)
    {
        return $request->user();
    }

    // Statistik untuk dashboard admin
    public function stats()
    {
        return [
            'users'    => \App\Models\User::count(),
            'travel'   => \App\Models\TravelSchedule::count(),
            'orders'   => \App\Models\Order::count(),
            'payments' => \App\Models\Payment::where('status', 'completed')->count()
        ];
    }

    // Registrasi user baru (admin/penumpang)
    public function register(Request $request)
    {
        $request->validate([
            'name'     => 'required',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'role'     => 'in:admin,penumpang'
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => $request->role ?? 'penumpang'
        ]);

        return response()->json([
            'message' => 'Registrasi berhasil',
            'user'    => $user
        ]);
    }

    // Login user
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah'],
            ]);
        }

        // Penamaan token sesuai role
        $tokenName = $user->role === 'admin' ? 'admin_token' : 'auth_token';

        // Buat token SPAtoken
        $token = $user->createToken($tokenName)->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'token'   => $token,
            'role'    => $user->role,
            'user'    => $user
        ]);
    }

    // Logout user
    public function logout(Request $request)
    {
        // Hapus token yang dipakai untuk sesi ini
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout berhasil.'
        ]);
    }
}
