<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\UserController;

/*
|--------------------------------------------------------------------------
| Public Routes (Tanpa Login)
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Wajib Login Sanctum)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    //  Route::get('/testing', [AuthController::class, 'testing']);
    // Logout user/admin
    Route::post('/logout', [AuthController::class, 'logout']);

    // Ambil user login (untuk dashboard user)
    Route::get('/me', function (Request $request) {
        return response()->json($request->user());
    });

    /*
    |--------------------------------------------------------------------------
    | Route Penumpang (User Biasa)
    |--------------------------------------------------------------------------
    */
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::post('/payments', [PaymentController::class, 'store']);

    Route::get('/testing', [AuthController::class, 'testing']);
    /*
    |--------------------------------------------------------------------------
    | Route Admin
    |--------------------------------------------------------------------------
    */
    Route::prefix('admin')->middleware('admin')->group(function () {

        // Dashboard admin – Ambil data admin yang login
        Route::get('/me', function () {
            return auth()->user();
        });
        // Route::get('/testing', [AuthController::class, 'testing']);

        // Statistik untuk dashboard admin
        Route::get('/stats', [AuthController::class, 'stats']);

        // CRUD Jadwal Travel
        Route::get('/schedules', [TravelScheduleController::class, 'index']);
        Route::post('/schedules', [TravelScheduleController::class, 'store']);
        Route::put('/schedules/{id}', [TravelScheduleController::class, 'update']);
        Route::delete('/schedules/{id}', [TravelScheduleController::class, 'destroy']);

        // Konfirmasi Pembayaran
        Route::post('/payments/confirm/{id}', [PaymentController::class, 'confirm']);

        // Kelola Pengguna
        Route::get('/users', [UserController::class, 'index']);
        Route::put('/users/{id}/role', [UserController::class, 'updateRole']);
    });
});
