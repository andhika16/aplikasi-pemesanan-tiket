# Routing Architecture Diagram

## Application Routing Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                    APLIKASI PEMESANAN TIKET                     │
│                    (Ticket Booking System)                      │
└─────────────────────────────────────────────────────────────────┘
                                │
                ┌───────────────┴───────────────┐
                │                               │
        ┌───────▼────────┐             ┌────────▼────────┐
        │   WEB ROUTES   │             │   API ROUTES    │
        │  (Frontend)    │             │   (Backend)     │
        └───────┬────────┘             └────────┬────────┘
                │                               │
                │                    ┌──────────┴──────────┐
                │                    │                     │
                │            ┌───────▼────────┐   ┌────────▼────────┐
                │            │  USER API      │   │   ADMIN API     │
                │            │  (api_user.php)│   │ (api_admin.php) │
                │            └───────┬────────┘   └────────┬────────┘
                │                    │                     │
    ┌───────────┴───────────┐        │                     │
    │                       │        │                     │
┌───▼────┐          ┌───────▼────┐   │                     │
│ PUBLIC │          │ PROTECTED  │   │                     │
│ ROUTES │          │   ROUTES   │   │                     │
└───┬────┘          └───────┬────┘   │                     │
    │                       │        │                     │
    │                       │        │                     │
```

## Detailed Route Structure

### 1. WEB ROUTES (`routes/web.php`)

```
┌─────────────────────────────────────────────────────────────┐
│                        WEB ROUTES                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  PUBLIC ROUTES (No Auth)                                    │
│  ├─ GET /                      → home                       │
│  ├─ GET /register              → register                   │
│  └─ GET /schedules             → schedules.browse           │
│                                                             │
│  AUTHENTICATED USER ROUTES (auth:sanctum)                   │
│  ├─ GET /dashboard             → user.dashboard             │
│  ├─ GET /my-orders             → user.orders                │
│  ├─ GET /booking/{id?}         → booking.create             │
│  ├─ GET /orders/{id}           → orders.detail              │
│  ├─ GET /orders/{id}/payment   → orders.payment             │
│  └─ GET /profile               → user.profile               │
│                                                             │
│  ADMIN ROUTES (auth:sanctum + /admin prefix)                │
│  ├─ GET /admin                 → admin.dashboard            │
│  ├─ GET /admin/login           → admin.login (no auth)      │
│  ├─ GET /admin/schedules       → admin.schedules            │
│  ├─ GET /admin/orders          → admin.orders               │
│  ├─ GET /admin/payments        → admin.payments             │
│  ├─ GET /admin/users           → admin.users                │
│  └─ GET /admin/reports         → admin.reports              │
│                                                             │
│  FALLBACK ROUTE                                             │
│  └─ ANY {path}                 → SPA Router Handler         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 2. USER API ROUTES (`routes/api_user.php`)

```
┌─────────────────────────────────────────────────────────────┐
│                      USER API ROUTES                        │
│                    Prefix: /api/user                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  PUBLIC ROUTES                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ AUTHENTICATION (/auth)                              │   │
│  │ ├─ POST /auth/register    → api.user.register       │   │
│  │ └─ POST /auth/login       → api.user.login          │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ SCHEDULES (/schedules)                              │   │
│  │ ├─ GET  /schedules        → api.schedules.index     │   │
│  │ └─ GET  /schedules/{id}   → api.schedules.show      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  PROTECTED ROUTES (auth:sanctum)                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ AUTHENTICATION (/auth)                              │   │
│  │ ├─ GET  /auth/me          → api.user.me             │   │
│  │ └─ POST /auth/logout      → api.user.logout         │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ORDERS (/orders)                                    │   │
│  │ ├─ GET    /orders                                   │   │
│  │ │         → api.orders.index                        │   │
│  │ ├─ POST   /orders                                   │   │
│  │ │         → api.orders.store                        │   │
│  │ ├─ PUT    /orders/{id}                              │   │
│  │ │         → api.orders.update                       │   │
│  │ ├─ DELETE /orders/{id}                              │   │
│  │ │         → api.orders.destroy                      │   │
│  │ ├─ GET    /orders/{id}/invoice                      │   │
│  │ │         → api.orders.invoice                      │   │
│  │ └─ POST   /orders/{id}/payment-confirm              │   │
│  │           → api.orders.payment.confirm              │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ PAYMENTS (/payments)                                │   │
│  │ └─ POST /payments         → api.payments.store      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3. ADMIN API ROUTES (`routes/api_admin.php`)

```
┌─────────────────────────────────────────────────────────────┐
│                     ADMIN API ROUTES                        │
│                    Prefix: /api/admin                       │
│          Middleware: auth:sanctum + AdminMiddleware         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ DASHBOARD                                           │   │
│  │ ├─ GET /me                → api.admin.me            │   │
│  │ └─ GET /stats             → api.admin.stats         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ SCHEDULES (/schedules)                              │   │
│  │ ├─ GET    /schedules                                │   │
│  │ │         → api.admin.schedules.index               │   │
│  │ ├─ POST   /schedules                                │   │
│  │ │         → api.admin.schedules.store               │   │
│  │ ├─ PUT    /schedules/{id}                           │   │
│  │ │         → api.admin.schedules.update              │   │
│  │ └─ DELETE /schedules/{id}                           │   │
│  │           → api.admin.schedules.destroy             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ORDERS (/orders)                                    │   │
│  │ └─ GET /orders            → api.admin.orders.index  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ PAYMENTS (/payments)                                │   │
│  │ └─ POST /payments/confirm/{id}                      │   │
│  │         → api.admin.payments.confirm                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ USERS (/users)                                      │   │
│  │ ├─ GET    /users                                    │   │
│  │ │         → api.admin.users.index                   │   │
│  │ ├─ GET    /users/{id}                               │   │
│  │ │         → api.admin.users.show                    │   │
│  │ ├─ PUT    /users/{id}/role                          │   │
│  │ │         → api.admin.users.updateRole              │   │
│  │ └─ DELETE /users/{id}                               │   │
│  │           → api.admin.users.destroy                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Diagrams

### Customer Booking Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Browse  │────▶│  Login/  │────▶│  Select  │────▶│  Create  │
│Schedules │     │ Register │     │ Schedule │     │  Order   │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
     │                                                    │
     │                                                    ▼
     │                                            ┌──────────┐
     │                                            │  Upload  │
     │                                            │ Payment  │
     │                                            │  Proof   │
     │                                            └──────────┘
     │                                                    │
     │                                                    ▼
     │                                            ┌──────────┐
     │                                            │   View   │
     │                                            │ Invoice  │
     │                                            └──────────┘
     │
     └─────────────────────────────────────────────────────┘
                    (Repeat booking)
```

### Admin Management Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│  Admin   │────▶│   View   │────▶│  Manage  │
│  Login   │     │Dashboard │     │Schedules │
└──────────┘     └──────────┘     └──────────┘
                      │                 │
                      │                 │
                      ▼                 ▼
              ┌──────────┐     ┌──────────┐
              │  Manage  │     │  Manage  │
              │  Orders  │     │  Users   │
              └──────────┘     └──────────┘
                      │                 │
                      │                 │
                      ▼                 ▼
              ┌──────────┐     ┌──────────┐
              │ Confirm  │     │  View    │
              │Payments  │     │ Reports  │
              └──────────┘     └──────────┘
```

## Middleware Flow

```
┌─────────────┐
│   Request   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Web/API    │
│  Routing    │
└──────┬──────┘
       │
       ├──────────────────────────────────┐
       │                                  │
       ▼                                  ▼
┌─────────────┐                  ┌─────────────┐
│   Public    │                  │  Protected  │
│   Routes    │                  │   Routes    │
└──────┬──────┘                  └──────┬──────┘
       │                                │
       │                                ▼
       │                         ┌─────────────┐
       │                         │auth:sanctum │
       │                         │ Middleware  │
       │                         └──────┬──────┘
       │                                │
       │                                ├──────────────┐
       │                                │              │
       │                                ▼              ▼
       │                         ┌──────────┐   ┌──────────┐
       │                         │   User   │   │  Admin   │
       │                         │  Routes  │   │  Routes  │
       │                         └──────────┘   └─────┬────┘
       │                                              │
       │                                              ▼
       │                                       ┌─────────────┐
       │                                       │   Admin     │
       │                                       │ Middleware  │
       │                                       └──────┬──────┘
       │                                              │
       ▼                                              ▼
┌─────────────────────────────────────────────────────────┐
│                     Controller                          │
└─────────────────────────────────────────────────────────┘
```

## Route Naming Convention

```
Pattern: {scope}.{resource}.{action}

Examples:
┌──────────────────────────┬─────────────────────────────┐
│ Route Name               │ Description                 │
├──────────────────────────┼─────────────────────────────┤
│ api.user.login           │ User API login endpoint     │
│ api.user.me              │ Get current user            │
│ api.orders.index         │ List user orders            │
│ api.orders.store         │ Create new order            │
│ api.admin.stats          │ Admin dashboard stats       │
│ api.admin.schedules.index│ List all schedules (admin)  │
│ user.dashboard           │ User web dashboard          │
│ admin.orders             │ Admin orders page           │
└──────────────────────────┴─────────────────────────────┘
```

## Security Layers

```
┌─────────────────────────────────────────────────────┐
│                   REQUEST                           │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│ Layer 1: CORS (Cross-Origin Resource Sharing)      │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│ Layer 2: CSRF Protection (Web Routes)               │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│ Layer 3: Authentication (auth:sanctum)              │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│ Layer 4: Authorization (AdminMiddleware)            │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│ Layer 5: Input Validation (Controller)              │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│                   RESPONSE                          │
└─────────────────────────────────────────────────────┘
```

---

**Legend:**
- `→` : Route name
- `├─` : Route branch
- `└─` : Last route in group
- `▼` : Flow direction
