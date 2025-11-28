<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;

// PUBLIC ROUTES (tanpa login)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',   [AuthController::class, 'login']);

Route::get('/schedules',         [TravelScheduleController::class, 'index']);
Route::get('/schedules/{id}',    [TravelScheduleController::class, 'show']);

// PROTECTED ROUTES (butuh login)
Route::middleware('auth:sanctum')->group(function () {

    // AUTH
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', function (Request $request) {
        return $request->user();
    });

    // PENUMPANG/USER ROUTES
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{orderId}/invoice', [OrderController::class, 'invoice']);
    Route::post('/orders/{orderId}/payment-confirm', [OrderController::class, 'paymentConfirm']);

    // EDIT & DELETE ORDER OLEH USER
    Route::put('/orders/{id}', [OrderController::class, 'update']);    // Edit jadwal/tiket pesanan
    Route::delete('/orders/{id}', [OrderController::class, 'destroy']); // Hapus pesanan

    Route::post('/payments', [PaymentController::class, 'store']);
});
