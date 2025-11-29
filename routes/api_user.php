<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;

/*
|--------------------------------------------------------------------------
| User API Routes
|--------------------------------------------------------------------------
|
| These routes handle all user-facing API endpoints including authentication,
| travel schedule browsing, ticket booking, and payment processing.
| All routes are prefixed with /api in RouteServiceProvider.
|
*/

// ============================================================================
// PUBLIC ROUTES (No Authentication Required)
// ============================================================================

/**
 * Authentication Routes (Root Level)
 * These are at /api/login and /api/register for frontend compatibility
 */
Route::post('/login', [AuthController::class, 'login'])
    ->name('api.login');

Route::post('/register', [AuthController::class, 'register'])
    ->name('api.register');

/**
 * Authentication Routes (Prefixed - for backward compatibility)
 */
Route::prefix('auth')->group(function () {
    // User Registration
    Route::post('/register', [AuthController::class, 'register'])
        ->name('api.user.register');
    
    // User Login
    Route::post('/login', [AuthController::class, 'login'])
        ->name('api.user.login');
});

/**
 * Public Travel Schedule Routes
 * Users can browse schedules without authentication
 */
Route::prefix('schedules')->group(function () {
    // Get all available travel schedules
    Route::get('/', [TravelScheduleController::class, 'index'])
        ->name('api.schedules.index');
    
    // Get specific schedule details
    Route::get('/{id}', [TravelScheduleController::class, 'show'])
        ->name('api.schedules.show');
});

// ============================================================================
// PROTECTED ROUTES (Authentication Required)
// ============================================================================

Route::middleware('auth:sanctum')->group(function () {

    // ------------------------------------------------------------------------
    // Authentication & User Profile
    // ------------------------------------------------------------------------
    
    // Get current authenticated user (root level)
    Route::get('/me', [AuthController::class, 'me'])
        ->name('api.me');
    
    // Logout current user (root level)
    Route::post('/logout', [AuthController::class, 'logout'])
        ->name('api.logout');
    
    Route::prefix('auth')->group(function () {
        // Get current authenticated user
        Route::get('/me', [AuthController::class, 'me'])
            ->name('api.user.me');
        
        // Logout current user
        Route::post('/logout', [AuthController::class, 'logout'])
            ->name('api.user.logout');
    });

    // ------------------------------------------------------------------------
    // Order Management Routes
    // ------------------------------------------------------------------------
    
    Route::prefix('orders')->group(function () {
        // Get all orders for authenticated user
        Route::get('/', [OrderController::class, 'index'])
            ->name('api.orders.index');
        
        // Create new order/booking
        Route::post('/', [OrderController::class, 'store'])
            ->name('api.orders.store');
        
        // Update order (change schedule) - only if not paid
        Route::put('/{id}', [OrderController::class, 'update'])
            ->name('api.orders.update');
        
        // Delete order - only if not paid
        Route::delete('/{id}', [OrderController::class, 'destroy'])
            ->name('api.orders.destroy');
        
        // Get order invoice
        Route::get('/{orderId}/invoice', [OrderController::class, 'invoice'])
            ->name('api.orders.invoice');
        
        // Submit payment confirmation with proof
        Route::post('/{orderId}/payment-confirm', [OrderController::class, 'paymentConfirm'])
            ->name('api.orders.payment.confirm');
    });

    // ------------------------------------------------------------------------
    // Payment Routes
    // ------------------------------------------------------------------------
    
    Route::prefix('payments')->group(function () {
        // Upload payment proof (auto-confirmed)
        Route::post('/', [PaymentController::class, 'store'])
            ->name('api.payments.store');
    });
});
