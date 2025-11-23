<?php
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\AdminMiddleware;

// ------------------------------
// PUBLIC ROUTES (tanpa login)
// ------------------------------

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

Route::get('/schedules',       [TravelScheduleController::class, 'index']);
Route::get('/schedules/{id}',  [TravelScheduleController::class, 'show']);

// ------------------------------
// PROTECTED ROUTES (butuh login)
// ------------------------------
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', function (Request $request) {
        return $request->user();
    });

    // --------------------------
    // PENUMPANG/USER ROUTES
    // --------------------------
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);

    Route::post('/orders/{orderId}/payment-confirm', [OrderController::class, 'paymentConfirm']);
    Route::get('/orders/{orderId}/invoice', [OrderController::class, 'invoice']);

    Route::post('/payments', [PaymentController::class, 'store']);

    // --------------------------
    // ADMIN ROUTES
    // --------------------------
    Route::prefix('admin')->middleware(AdminMiddleware::class)->group(function () {
        // Admin Authentication/Profile
        Route::get('/me', function () {
            return auth()->user();
        });
        // Statistik untuk dashboard admin
        Route::get('/stats', [AuthController::class, 'stats']);

        // CRUD Jadwal Travel (admin only)
        Route::post('/schedules', [TravelScheduleController::class, 'store']);
        Route::put('/schedules/{id}', [TravelScheduleController::class, 'update']);
        Route::delete('/schedules/{id}', [TravelScheduleController::class, 'destroy']);

        // User Management (list dan update role pengguna)
        Route::get('/users', [UserController::class, 'index']);
        Route::put('/users/{id}/role', [UserController::class, 'updateRole']);

        // List seluruh pesanan (admin)
        Route::get('/orders', [OrderController::class, 'adminIndex']);

        // Konfirmasi pembayaran oleh admin
        Route::post('/payments/confirm/{id}', [PaymentController::class, 'confirm']);
    });
});
