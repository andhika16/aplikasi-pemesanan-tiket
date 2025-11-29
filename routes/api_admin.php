<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\TravelScheduleController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\AdminMiddleware;

/*
|--------------------------------------------------------------------------
| Admin API Routes
|--------------------------------------------------------------------------
|
| These routes handle all admin panel API endpoints including dashboard
| statistics, travel schedule management, order management, payment
| confirmation, and user management.
| All routes require admin authentication and are prefixed with /api/admin.
|
*/

// ============================================================================
// ADMIN PROTECTED ROUTES
// ============================================================================
// All routes require authentication and admin role

Route::prefix('admin')
    ->middleware(['auth:sanctum', AdminMiddleware::class])
    ->group(function () {

    // ------------------------------------------------------------------------
    // Admin Profile & Dashboard
    // ------------------------------------------------------------------------
    
    // Get current admin user profile
    Route::get('/me', function () {
        return auth()->user();
    })->name('api.admin.me');

    // Get dashboard statistics
    Route::get('/stats', [AuthController::class, 'stats'])
        ->name('api.admin.stats');

    // ------------------------------------------------------------------------
    // Travel Schedule Management (CRUD)
    // ------------------------------------------------------------------------
    
    Route::prefix('schedules')->group(function () {
        // Get all schedules with order details (for reports)
        Route::get('/', [TravelScheduleController::class, 'adminIndex'])
            ->name('api.admin.schedules.index');
        
        // Create new travel schedule
        Route::post('/', [TravelScheduleController::class, 'store'])
            ->name('api.admin.schedules.store');
        
        // Update existing schedule
        Route::put('/{id}', [TravelScheduleController::class, 'update'])
            ->name('api.admin.schedules.update');
        
        // Delete schedule
        Route::delete('/{id}', [TravelScheduleController::class, 'destroy'])
            ->name('api.admin.schedules.destroy');
    });

    // ------------------------------------------------------------------------
    // Order Management
    // ------------------------------------------------------------------------
    
    Route::prefix('orders')->group(function () {
        // Get all orders from all users
        Route::get('/', [OrderController::class, 'adminIndex'])
            ->name('api.admin.orders.index');
    });

    // ------------------------------------------------------------------------
    // Payment Management
    // ------------------------------------------------------------------------
    
    Route::prefix('payments')->group(function () {
        // Confirm payment manually (if needed)
        Route::post('/confirm/{id}', [PaymentController::class, 'confirm'])
            ->name('api.admin.payments.confirm');
    });

    // ------------------------------------------------------------------------
    // User Management
    // ------------------------------------------------------------------------
    
    Route::prefix('users')->group(function () {
        // Get all users
        Route::get('/', [UserController::class, 'index'])
            ->name('api.admin.users.index');
        
        // Get specific user details
        Route::get('/{id}', [UserController::class, 'show'])
            ->name('api.admin.users.show');
        
        // Update user role
        Route::put('/{id}/role', [UserController::class, 'updateRole'])
            ->name('api.admin.users.updateRole');
        
        // Delete user
        Route::delete('/{id}', [UserController::class, 'destroy'])
            ->name('api.admin.users.destroy');
    });
});
