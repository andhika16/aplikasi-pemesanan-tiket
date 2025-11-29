<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    /**
     * Register a new user
     *
     * @param array $data
     * @return User
     */
    public function register(array $data): User
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'role' => $data['role'] ?? 'penumpang'
        ]);

        return $user;
    }

    /**
     * Authenticate user and create token
     *
     * @param array $credentials
     * @return array
     * @throws ValidationException
     */
    public function login(array $credentials): array
    {
        $user = User::where('email', $credentials['email'])->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah'],
            ]);
        }

        // Create token
        $token = $this->createToken($user);

        return [
            'message' => 'Login berhasil',
            'token' => $token,
            'role' => $user->role,
            'user' => $user
        ];
    }

    /**
     * Logout user by deleting current token
     *
     * @param User $user
     * @return void
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()->delete();
    }

    /**
     * Create authentication token for user
     *
     * @param User $user
     * @return string
     */
    public function createToken(User $user): string
    {
        // Use consistent token name for all users
        $tokenName = 'auth_token';
        
        return $user->createToken($tokenName)->plainTextToken;
    }

    /**
     * Get authenticated user statistics (for admin dashboard)
     *
     * @return array
     */
    public function getStats(): array
    {
        return [
            'users' => \App\Models\User::count(),
            'travel' => \App\Models\TravelSchedule::count(),
            'orders' => \App\Models\Order::count(),
            'payments' => \App\Models\Payment::where('status', 'berhasil')->count()
        ];
    }
}
