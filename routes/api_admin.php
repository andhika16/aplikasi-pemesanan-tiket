<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\AdminMiddleware;

Route::prefix('admin')->middleware(['auth:sanctum', AdminMiddleware::class])->group(function () {
    // Admin Profile
    Route::get('/me', function () {
        return auth()->user();
    });

    // Statistik dashboard
    Route::get('/stats', [AuthController::class, 'stats']);

    // CRUD Jadwal Travel (admin only)
    Route::get('/schedules', [TravelScheduleController::class, 'adminIndex']); // pakai adminIndex khusus untuk laporan
    Route::post('/schedules', [TravelScheduleController::class, 'store']);
    Route::put('/schedules/{id}', [TravelScheduleController::class, 'update']);
    Route::delete('/schedules/{id}', [TravelScheduleController::class, 'destroy']);

    // User Management
    Route::get('/users', [UserController::class, 'index']);
    Route::put('/users/{id}/role', [UserController::class, 'updateRole']);

    // List seluruh pesanan (admin)
    Route::get('/orders', [OrderController::class, 'adminIndex']);

    // Konfirmasi pembayaran oleh admin
    Route::post('/payments/confirm/{id}', [PaymentController::class, 'confirm']);
});
