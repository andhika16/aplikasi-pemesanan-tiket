# Routing Structure Guide

## Overview

This document provides a comprehensive guide to the routing structure of the Aplikasi Pemesanan Tiket (Ticket Booking Application). The routing has been refactored to follow Laravel best practices with clear organization, proper naming conventions, and comprehensive documentation.

## Route Files

### 1. `routes/web.php` - Web Routes (Frontend)
Handles all frontend page routes for the Vue.js SPA.

### 2. `routes/api_user.php` - User API Routes
Handles all user-facing API endpoints (authentication, booking, payments).

### 3. `routes/api_admin.php` - Admin API Routes
Handles all admin panel API endpoints (management, statistics, confirmations).

---

## Web Routes (`routes/web.php`)

### Public Routes

| Route | Name | Description |
|-------|------|-------------|
| `GET /` | `home` | Landing page / Login page |
| `GET /register` | `register` | User registration page |
| `GET /schedules` | `schedules.browse` | Browse travel schedules (public) |

### Authenticated User Routes
**Middleware:** `auth:sanctum`

| Route | Name | Description |
|-------|------|-------------|
| `GET /dashboard` | `user.dashboard` | User dashboard |
| `GET /my-orders` | `user.orders` | View all user's orders |
| `GET /booking/{scheduleId?}` | `booking.create` | Create new booking |
| `GET /orders/{orderId}` | `orders.detail` | View order details/invoice |
| `GET /orders/{orderId}/payment` | `orders.payment` | Payment confirmation page |
| `GET /profile` | `user.profile` | User profile page |

### Admin Routes
**Prefix:** `/admin`  
**Middleware:** `auth:sanctum`

| Route | Name | Description |
|-------|------|-------------|
| `GET /admin` | `admin.dashboard` | Admin dashboard |
| `GET /admin/login` | `admin.login` | Admin login page (no auth) |
| `GET /admin/schedules` | `admin.schedules` | Manage travel schedules |
| `GET /admin/orders` | `admin.orders` | Manage all orders |
| `GET /admin/payments` | `admin.payments` | Manage payments |
| `GET /admin/users` | `admin.users` | User management |
| `GET /admin/reports` | `admin.reports` | View reports |

### Fallback Route
- Handles Vue Router client-side routing
- Automatically serves correct view based on URL (admin vs user)

---

## User API Routes (`routes/api_user.php`)

### Public Routes

#### Authentication
**Prefix:** `/auth`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `POST` | `/auth/register` | `api.user.register` | User registration |
| `POST` | `/auth/login` | `api.user.login` | User login |

#### Travel Schedules
**Prefix:** `/schedules`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/schedules` | `api.schedules.index` | Get all schedules |
| `GET` | `/schedules/{id}` | `api.schedules.show` | Get schedule details |

### Protected Routes
**Middleware:** `auth:sanctum`

#### Authentication & Profile
**Prefix:** `/auth`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/auth/me` | `api.user.me` | Get current user |
| `POST` | `/auth/logout` | `api.user.logout` | Logout user |

#### Order Management
**Prefix:** `/orders`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/orders` | `api.orders.index` | Get user's orders |
| `POST` | `/orders` | `api.orders.store` | Create new order |
| `PUT` | `/orders/{id}` | `api.orders.update` | Update order (unpaid only) |
| `DELETE` | `/orders/{id}` | `api.orders.destroy` | Delete order (unpaid only) |
| `GET` | `/orders/{orderId}/invoice` | `api.orders.invoice` | Get order invoice |
| `POST` | `/orders/{orderId}/payment-confirm` | `api.orders.payment.confirm` | Submit payment proof |

#### Payments
**Prefix:** `/payments`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `POST` | `/payments` | `api.payments.store` | Upload payment proof (auto-confirmed) |

---

## Admin API Routes (`routes/api_admin.php`)

**Prefix:** `/admin`  
**Middleware:** `auth:sanctum`, `AdminMiddleware`

### Admin Profile & Dashboard

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/admin/me` | `api.admin.me` | Get admin profile |
| `GET` | `/admin/stats` | `api.admin.stats` | Get dashboard statistics |

### Travel Schedule Management
**Prefix:** `/admin/schedules`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/admin/schedules` | `api.admin.schedules.index` | Get all schedules (with orders) |
| `POST` | `/admin/schedules` | `api.admin.schedules.store` | Create new schedule |
| `PUT` | `/admin/schedules/{id}` | `api.admin.schedules.update` | Update schedule |
| `DELETE` | `/admin/schedules/{id}` | `api.admin.schedules.destroy` | Delete schedule |

### Order Management
**Prefix:** `/admin/orders`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/admin/orders` | `api.admin.orders.index` | Get all orders from all users |

### Payment Management
**Prefix:** `/admin/payments`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `POST` | `/admin/payments/confirm/{id}` | `api.admin.payments.confirm` | Manually confirm payment |

### User Management
**Prefix:** `/admin/users`

| Method | Route | Name | Description |
|--------|-------|------|-------------|
| `GET` | `/admin/users` | `api.admin.users.index` | Get all users |
| `GET` | `/admin/users/{id}` | `api.admin.users.show` | Get user details |
| `PUT` | `/admin/users/{id}/role` | `api.admin.users.updateRole` | Update user role |
| `DELETE` | `/admin/users/{id}` | `api.admin.users.destroy` | Delete user |

---

## Key Improvements

### 1. **Named Routes**
All routes now have descriptive names for easier reference in code:
```php
// Instead of hardcoding URLs
redirect('/orders');

// Use named routes
redirect()->route('api.orders.index');
```

### 2. **Route Grouping**
Related routes are grouped together with prefixes:
```php
Route::prefix('orders')->group(function () {
    Route::get('/', ...);
    Route::post('/', ...);
    Route::put('/{id}', ...);
});
```

### 3. **Comprehensive Documentation**
- Clear comments explaining each route's purpose
- Section headers for better organization
- Inline documentation for complex logic

### 4. **Consistent Structure**
- Public routes first, then protected routes
- Logical grouping by feature/resource
- Consistent naming conventions

### 5. **SPA Fallback Route**
Handles Vue Router properly:
```php
Route::fallback(function () {
    if (request()->is('admin/*') || request()->is('admin')) {
        return view('admin.index');
    }
    return view('user.index');
});
```

### 6. **Middleware Organization**
Clear middleware application:
- `auth:sanctum` for authenticated routes
- `AdminMiddleware` for admin-only routes
- `withoutMiddleware()` for exceptions

---

## Usage Examples

### In Controllers
```php
// Redirect to named route
return redirect()->route('user.dashboard');

// Generate URL
$url = route('api.orders.invoice', ['orderId' => $order->id]);
```

### In Vue.js
```javascript
// API calls using route names (if you implement a route helper)
axios.get('/api/user/orders')
axios.post('/api/user/orders', orderData)
axios.get(`/api/user/orders/${orderId}/invoice`)
```

### In Blade Templates
```blade
<a href="{{ route('user.dashboard') }}">Dashboard</a>
<a href="{{ route('orders.detail', ['orderId' => $order->id]) }}">View Order</a>
```

---

## Testing Routes

### List All Routes
```bash
php artisan route:list
```

### Filter by Name
```bash
php artisan route:list --name=api.user
php artisan route:list --name=api.admin
```

### Filter by Method
```bash
php artisan route:list --method=GET
php artisan route:list --method=POST
```

---

## Security Considerations

1. **Authentication**: All sensitive routes protected with `auth:sanctum`
2. **Authorization**: Admin routes protected with `AdminMiddleware`
3. **CSRF Protection**: Enabled for web routes (disabled for API routes)
4. **Rate Limiting**: Consider adding rate limiting for API routes
5. **Input Validation**: All controller methods should validate input

---

## Future Enhancements

1. **API Versioning**: Consider adding `/api/v1/` prefix
2. **Rate Limiting**: Add throttle middleware for API routes
3. **API Resources**: Use Laravel API Resources for consistent responses
4. **Route Caching**: Enable route caching in production
5. **API Documentation**: Generate OpenAPI/Swagger documentation

---

## Maintenance

When adding new routes:

1. ✅ Add descriptive comments
2. ✅ Use named routes
3. ✅ Group related routes
4. ✅ Apply appropriate middleware
5. ✅ Update this documentation
6. ✅ Test the route
7. ✅ Clear route cache: `php artisan route:clear`

---

## Contact

For questions or issues related to routing, please refer to:
- Laravel Routing Documentation: https://laravel.com/docs/routing
- This project's README.md
