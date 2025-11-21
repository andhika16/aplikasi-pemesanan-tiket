<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\UserController;

/*
|--------------------------------------------------------------------------
| Public Routes (Tanpa Auth)
|--------------------------------------------------------------------------
*/

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Wajib Login Sanctum)
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // Ambil user yang sedang login
    Route::get('/me', function () {
        return auth()->user();
    });

    /*
    |--------------------------------------------------------------------------
    | User Routes (Penumpang)
    |--------------------------------------------------------------------------
    */
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);

    Route::post('/payments', [PaymentController::class, 'store']);


    /*
    |--------------------------------------------------------------------------
    | Admin Routes (Khusus Admin)
    |--------------------------------------------------------------------------
    */
    Route::middleware('admin')->group(function () {

        // CRUD Jadwal Travel
        Route::get('/schedules', [TravelScheduleController::class, 'index']);
        Route::post('/schedules', [TravelScheduleController::class, 'store']);
        Route::put('/schedules/{id}', [TravelScheduleController::class, 'update']);
        Route::delete('/schedules/{id}', [TravelScheduleController::class, 'destroy']);

        // Konfirmasi Pembayaran
        Route::post('/payments/confirm/{id}', [PaymentController::class, 'confirm']);

        // Daftar user untuk dashboard admin
        Route::get('/users', [UserController::class, 'index']);

        // Update role user
        Route::put('/users/{id}/role', [UserController::class, 'updateRole']);
    });

});
