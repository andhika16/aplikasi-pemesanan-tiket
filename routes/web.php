<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// ============================================================================
// PUBLIC ROUTES
// ============================================================================

/**
 * Landing Page / Login Page
 * Serves the main Vue.js SPA entry point for users
 */
Route::get('/', function () {
    return view('user.index');
})->name('home');

/**
 * User Registration Page
 * Alternative route if you have a separate registration view
 */
Route::get('/register', function () {
    return view('user.index');
})->name('register');

/**
 * Browse Travel Schedules (Public)
 * Users can view available schedules without logging in
 */
Route::get('/schedules', function () {
    return view('user.index');
})->name('schedules.browse');

// ============================================================================
// AUTHENTICATED USER ROUTES
// ============================================================================

Route::middleware(['auth:sanctum'])->group(function () {
    
    /**
     * User Dashboard
     * Main dashboard for authenticated users to view their bookings
     */
    Route::get('/dashboard', function () {
        return view('user.index');
    })->name('user.dashboard');

    /**
     * My Orders / Bookings
     * View all user's ticket orders
     */
    Route::get('/my-orders', function () {
        return view('user.index');
    })->name('user.orders');

    /**
     * Booking Page
     * Create new ticket booking
     */
    Route::get('/booking/{scheduleId?}', function ($scheduleId = null) {
        return view('user.index');
    })->name('booking.create');

    /**
     * Order Detail / Invoice
     * View specific order details and invoice
     */
    Route::get('/orders/{orderId}', function ($orderId) {
        return view('user.index');
    })->name('orders.detail');

    /**
     * Payment Confirmation Page
     * Upload payment proof for an order
     */
    Route::get('/orders/{orderId}/payment', function ($orderId) {
        return view('user.index');
    })->name('orders.payment');

    /**
     * User Profile
     * View and edit user profile
     */
    Route::get('/profile', function () {
        return view('user.index');
    })->name('user.profile');
});

// ============================================================================
// ADMIN ROUTES
// ============================================================================

Route::prefix('admin')->middleware(['auth:sanctum'])->group(function () {
    
    /**
     * Admin Dashboard
     * Main admin panel with statistics
     */
    Route::get('/', function () {
        return view('admin.index');
    })->name('admin.dashboard');

    /**
     * Admin Login Page (if separate from user login)
     */
    Route::get('/login', function () {
        return view('admin.index');
    })->name('admin.login')->withoutMiddleware(['auth:sanctum']);

    /**
     * Manage Travel Schedules
     * CRUD operations for travel schedules
     */
    Route::get('/schedules', function () {
        return view('admin.index');
    })->name('admin.schedules');

    /**
     * Manage Orders
     * View and manage all customer orders
     */
    Route::get('/orders', function () {
        return view('admin.index');
    })->name('admin.orders');

    /**
     * Manage Payments
     * Confirm and manage payment transactions
     */
    Route::get('/payments', function () {
        return view('admin.index');
    })->name('admin.payments');

    /**
     * Manage Users
     * User management and role assignment
     */
    Route::get('/users', function () {
        return view('admin.index');
    })->name('admin.users');

    /**
     * Reports
     * Generate and view various reports
     */
    Route::get('/reports', function () {
        return view('admin.index');
    })->name('admin.reports');
});

// ============================================================================
// FALLBACK ROUTE
// ============================================================================

/**
 * SPA Fallback Route
 * Catch-all route for Vue Router to handle client-side routing
 * This ensures that refreshing on any Vue route works correctly
 */
Route::fallback(function () {
    // Determine if request is for admin or user based on URL
    if (request()->is('admin/*') || request()->is('admin')) {
        return view('admin.index');
    }
    return view('user.index');
});
