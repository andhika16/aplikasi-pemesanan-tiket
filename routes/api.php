
<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;

use Illuminate\Support\Facades\Route;




Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);
Route::post('/testing',    [AuthController::class, 'testing']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    // User-only routes
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);

    Route::post('/payments', [PaymentController::class, 'store']);

    // Admin-only routes
    Route::middleware('admin')->group(function () {
        Route::post('/schedules', [TravelScheduleController::class, 'store']);
        Route::put('/schedules/{id}', [TravelScheduleController::class, 'update']);
        Route::delete('/schedules/{id}', [TravelScheduleController::class, 'destroy']);
        Route::post('/payments/confirm/{id}', [PaymentController::class, 'confirm']);
    });
});
