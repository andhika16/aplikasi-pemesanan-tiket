# Routing Usage Examples

This document provides practical code examples for using the refactored routes in your Vue.js application.

---

## Table of Contents
1. [Vue Router Configuration](#vue-router-configuration)
2. [API Service Examples](#api-service-examples)
3. [Component Examples](#component-examples)
4. [Laravel Blade Examples](#laravel-blade-examples)
5. [Controller Examples](#controller-examples)

---

## Vue Router Configuration

### User Routes (Vue Router)

```javascript
// router/index.js or router/user.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Register.vue')
  },
  {
    path: '/schedules',
    name: 'schedules',
    component: () => import('@/views/Schedules.vue')
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/my-orders',
    name: 'my-orders',
    component: () => import('@/views/MyOrders.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/booking/:scheduleId?',
    name: 'booking',
    component: () => import('@/views/Booking.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/orders/:orderId',
    name: 'order-detail',
    component: () => import('@/views/OrderDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/orders/:orderId/payment',
    name: 'order-payment',
    component: () => import('@/views/OrderPayment.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/Profile.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('auth_token')
  
  if (to.meta.requiresAuth && !token) {
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router
```

### Admin Routes (Vue Router)

```javascript
// router/admin.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/views/admin/Login.vue')
  },
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: () => import('@/views/admin/Dashboard.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/schedules',
    name: 'admin-schedules',
    component: () => import('@/views/admin/Schedules.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/orders',
    name: 'admin-orders',
    component: () => import('@/views/admin/Orders.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/payments',
    name: 'admin-payments',
    component: () => import('@/views/admin/Payments.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: () => import('@/views/admin/Users.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/reports',
    name: 'admin-reports',
    component: () => import('@/views/admin/Reports.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('admin_token')
  const userRole = localStorage.getItem('user_role')
  
  if (to.meta.requiresAuth && !token) {
    next({ name: 'admin-login' })
  } else if (to.meta.requiresAdmin && userRole !== 'admin') {
    next({ name: 'admin-login' })
  } else {
    next()
  }
})

export default router
```

---

## API Service Examples

### Authentication Service

```javascript
// services/authService.js
import axios from 'axios'

const API_BASE = '/api'

export default {
  // User Registration
  async register(userData) {
    try {
      const response = await axios.post(`${API_BASE}/auth/register`, userData)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // User Login
  async login(credentials) {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, credentials)
      
      // Store token and user info
      if (response.data.token) {
        const tokenKey = response.data.role === 'admin' ? 'admin_token' : 'auth_token'
        localStorage.setItem(tokenKey, response.data.token)
        localStorage.setItem('user_role', response.data.role)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        
        // Set default authorization header
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      }
      
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Get Current User
  async getCurrentUser() {
    try {
      const response = await axios.get(`${API_BASE}/auth/me`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Logout
  async logout() {
    try {
      await axios.post(`${API_BASE}/auth/logout`)
      
      // Clear local storage
      localStorage.removeItem('auth_token')
      localStorage.removeItem('admin_token')
      localStorage.removeItem('user_role')
      localStorage.removeItem('user')
      
      // Remove authorization header
      delete axios.defaults.headers.common['Authorization']
    } catch (error) {
      throw error.response.data
    }
  }
}
```

### Schedule Service

```javascript
// services/scheduleService.js
import axios from 'axios'

const API_BASE = '/api'

export default {
  // Get all schedules (public)
  async getAllSchedules() {
    try {
      const response = await axios.get(`${API_BASE}/schedules`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Get schedule by ID
  async getScheduleById(id) {
    try {
      const response = await axios.get(`${API_BASE}/schedules/${id}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Get all schedules with orders
  async getAdminSchedules() {
    try {
      const response = await axios.get(`${API_BASE}/admin/schedules`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Create schedule
  async createSchedule(scheduleData) {
    try {
      const response = await axios.post(`${API_BASE}/admin/schedules`, scheduleData)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Update schedule
  async updateSchedule(id, scheduleData) {
    try {
      const response = await axios.put(`${API_BASE}/admin/schedules/${id}`, scheduleData)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Delete schedule
  async deleteSchedule(id) {
    try {
      const response = await axios.delete(`${API_BASE}/admin/schedules/${id}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  }
}
```

### Order Service

```javascript
// services/orderService.js
import axios from 'axios'

const API_BASE = '/api'

export default {
  // Get user's orders
  async getMyOrders() {
    try {
      const response = await axios.get(`${API_BASE}/orders`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Create new order
  async createOrder(orderData) {
    try {
      const response = await axios.post(`${API_BASE}/orders`, orderData)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Update order (change schedule)
  async updateOrder(orderId, orderData) {
    try {
      const response = await axios.put(`${API_BASE}/orders/${orderId}`, orderData)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Delete order
  async deleteOrder(orderId) {
    try {
      const response = await axios.delete(`${API_BASE}/orders/${orderId}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Get order invoice
  async getInvoice(orderId) {
    try {
      const response = await axios.get(`${API_BASE}/orders/${orderId}/invoice`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Submit payment confirmation
  async confirmPayment(orderId, paymentData) {
    try {
      const formData = new FormData()
      formData.append('payment_method', paymentData.payment_method)
      
      if (paymentData.payment_proof) {
        formData.append('payment_proof', paymentData.payment_proof)
      }
      
      const response = await axios.post(
        `${API_BASE}/orders/${orderId}/payment-confirm`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Get all orders
  async getAllOrders() {
    try {
      const response = await axios.get(`${API_BASE}/admin/orders`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  }
}
```

### Payment Service

```javascript
// services/paymentService.js
import axios from 'axios'

const API_BASE = '/api'

export default {
  // Upload payment proof (auto-confirmed)
  async uploadPaymentProof(paymentData) {
    try {
      const formData = new FormData()
      formData.append('order_id', paymentData.order_id)
      formData.append('metode_pembayaran', paymentData.metode_pembayaran)
      
      if (paymentData.bukti_transfer) {
        formData.append('bukti_transfer', paymentData.bukti_transfer)
      }
      
      const response = await axios.post(`${API_BASE}/payments`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Admin: Manually confirm payment
  async confirmPayment(paymentId) {
    try {
      const response = await axios.post(`${API_BASE}/admin/payments/confirm/${paymentId}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  }
}
```

### Admin Service

```javascript
// services/adminService.js
import axios from 'axios'

const API_BASE = '/api/admin'

export default {
  // Get dashboard statistics
  async getStats() {
    try {
      const response = await axios.get(`${API_BASE}/stats`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Get all users
  async getAllUsers() {
    try {
      const response = await axios.get(`${API_BASE}/users`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Get user by ID
  async getUserById(userId) {
    try {
      const response = await axios.get(`${API_BASE}/users/${userId}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Update user role
  async updateUserRole(userId, role) {
    try {
      const response = await axios.put(`${API_BASE}/users/${userId}/role`, { role })
      return response.data
    } catch (error) {
      throw error.response.data
    }
  },

  // Delete user
  async deleteUser(userId) {
    try {
      const response = await axios.delete(`${API_BASE}/users/${userId}`)
      return response.data
    } catch (error) {
      throw error.response.data
    }
  }
}
```

---

## Component Examples

### Login Component

```vue
<!-- views/Login.vue -->
<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label>Email:</label>
        <input v-model="credentials.email" type="email" required />
      </div>
      <div class="form-group">
        <label>Password:</label>
        <input v-model="credentials.password" type="password" required />
      </div>
      <button type="submit">Login</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import authService from '@/services/authService'

export default {
  data() {
    return {
      credentials: {
        email: '',
        password: ''
      },
      error: null
    }
  },
  methods: {
    async handleLogin() {
      try {
        const response = await authService.login(this.credentials)
        
        // Redirect based on role
        if (response.role === 'admin') {
          this.$router.push({ name: 'admin-dashboard' })
        } else {
          this.$router.push({ name: 'dashboard' })
        }
      } catch (error) {
        this.error = error.message || 'Login failed'
      }
    }
  }
}
</script>
```

### Schedule List Component

```vue
<!-- views/Schedules.vue -->
<template>
  <div class="schedules-container">
    <h2>Available Travel Schedules</h2>
    
    <div v-if="loading">Loading...</div>
    
    <div v-else class="schedule-grid">
      <div 
        v-for="schedule in schedules" 
        :key="schedule.id" 
        class="schedule-card"
      >
        <h3>{{ schedule.tujuan }}</h3>
        <p>Date: {{ schedule.tanggal_berangkat }}</p>
        <p>Time: {{ schedule.jam_berangkat }}</p>
        <p>Price: Rp {{ formatPrice(schedule.harga) }}</p>
        <p>Available: {{ schedule.kuota }} seats</p>
        
        <button 
          @click="bookSchedule(schedule.id)"
          :disabled="schedule.kuota === 0"
        >
          {{ schedule.kuota > 0 ? 'Book Now' : 'Sold Out' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import scheduleService from '@/services/scheduleService'

export default {
  data() {
    return {
      schedules: [],
      loading: true
    }
  },
  async mounted() {
    await this.loadSchedules()
  },
  methods: {
    async loadSchedules() {
      try {
        this.schedules = await scheduleService.getAllSchedules()
      } catch (error) {
        console.error('Failed to load schedules:', error)
      } finally {
        this.loading = false
      }
    },
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price)
    },
    bookSchedule(scheduleId) {
      this.$router.push({ 
        name: 'booking', 
        params: { scheduleId } 
      })
    }
  }
}
</script>
```

### Booking Component

```vue
<!-- views/Booking.vue -->
<template>
  <div class="booking-container">
    <h2>Book Your Ticket</h2>
    
    <div v-if="schedule" class="schedule-details">
      <h3>{{ schedule.tujuan }}</h3>
      <p>Date: {{ schedule.tanggal_berangkat }}</p>
      <p>Time: {{ schedule.jam_berangkat }}</p>
      <p>Price: Rp {{ formatPrice(schedule.harga) }}</p>
    </div>
    
    <form @submit.prevent="handleBooking">
      <div class="form-group">
        <label>Number of Tickets:</label>
        <input 
          v-model.number="bookingData.jumlah_tiket" 
          type="number" 
          min="1" 
          max="1" 
          required 
        />
        <small>Currently limited to 1 ticket per booking</small>
      </div>
      
      <button type="submit" :disabled="submitting">
        {{ submitting ? 'Processing...' : 'Confirm Booking' }}
      </button>
      
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import scheduleService from '@/services/scheduleService'
import orderService from '@/services/orderService'

export default {
  data() {
    return {
      schedule: null,
      bookingData: {
        travel_schedule_id: null,
        jumlah_tiket: 1
      },
      submitting: false,
      error: null
    }
  },
  async mounted() {
    const scheduleId = this.$route.params.scheduleId
    if (scheduleId) {
      await this.loadSchedule(scheduleId)
    }
  },
  methods: {
    async loadSchedule(id) {
      try {
        this.schedule = await scheduleService.getScheduleById(id)
        this.bookingData.travel_schedule_id = id
      } catch (error) {
        this.error = 'Failed to load schedule details'
      }
    },
    async handleBooking() {
      this.submitting = true
      this.error = null
      
      try {
        const response = await orderService.createOrder(this.bookingData)
        
        // Redirect to payment page
        this.$router.push({ 
          name: 'order-payment', 
          params: { orderId: response.data.id } 
        })
      } catch (error) {
        this.error = error.message || 'Booking failed'
      } finally {
        this.submitting = false
      }
    },
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price)
    }
  }
}
</script>
```

---

## Laravel Blade Examples

### Using Named Routes in Blade

```blade
{{-- resources/views/welcome.blade.php --}}
<!DOCTYPE html>
<html>
<head>
    <title>Ticket Booking</title>
</head>
<body>
    <nav>
        <a href="{{ route('home') }}">Home</a>
        <a href="{{ route('schedules.browse') }}">Browse Schedules</a>
        <a href="{{ route('register') }}">Register</a>
        
        @auth
            <a href="{{ route('user.dashboard') }}">Dashboard</a>
            <a href="{{ route('user.orders') }}">My Orders</a>
            <a href="{{ route('user.profile') }}">Profile</a>
        @endauth
    </nav>
    
    <main>
        @yield('content')
    </main>
</body>
</html>
```

---

## Controller Examples

### Using Named Routes in Controllers

```php
<?php
// app/Http/Controllers/OrderController.php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        // ... create order logic
        
        // Redirect using named route
        return redirect()
            ->route('orders.detail', ['orderId' => $order->id])
            ->with('success', 'Order created successfully');
    }
    
    public function update(Request $request, $id)
    {
        // ... update order logic
        
        // Redirect back to orders list
        return redirect()
            ->route('user.orders')
            ->with('success', 'Order updated successfully');
    }
    
    public function destroy($id)
    {
        // ... delete order logic
        
        // Return JSON response with redirect URL
        return response()->json([
            'message' => 'Order deleted successfully',
            'redirect' => route('user.orders')
        ]);
    }
}
```

### Generating URLs in Controllers

```php
<?php
// app/Http/Controllers/PaymentController.php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function store(Request $request)
    {
        // ... payment processing logic
        
        // Generate invoice URL
        $invoiceUrl = route('api.orders.invoice', ['orderId' => $order->id]);
        
        return response()->json([
            'message' => 'Payment confirmed',
            'invoice_url' => $invoiceUrl
        ]);
    }
}
```

---

## Axios Configuration

### Setting up Axios with Authentication

```javascript
// plugins/axios.js
import axios from 'axios'
import router from '@/router'

// Set base URL
axios.defaults.baseURL = process.env.VUE_APP_API_URL || 'http://localhost:8000'

// Set default headers
axios.defaults.headers.common['Accept'] = 'application/json'
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'

// Request interceptor - Add auth token
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('admin_token')
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Unauthorized - redirect to login
      if (error.response.status === 401) {
        localStorage.clear()
        router.push({ name: 'home' })
      }
      
      // Forbidden - redirect to home
      if (error.response.status === 403) {
        router.push({ name: 'home' })
      }
    }
    
    return Promise.reject(error)
  }
)

export default axios
```

---

## Testing Examples

### API Route Testing

```php
<?php
// tests/Feature/OrderTest.php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\TravelSchedule;
use Illuminate\Foundation\Testing\RefreshDatabase;

class OrderTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_order()
    {
        $user = User::factory()->create();
        $schedule = TravelSchedule::factory()->create(['kuota' => 10]);

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('api.orders.store'), [
                'travel_schedule_id' => $schedule->id,
                'jumlah_tiket' => 1
            ]);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'message',
                'data' => ['id', 'user_id', 'travel_schedule_id']
            ]);
    }

    public function test_user_can_view_their_orders()
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user, 'sanctum')
            ->getJson(route('api.orders.index'));

        $response->assertStatus(200);
    }
}
```

---

This guide provides comprehensive examples for implementing and using the refactored routing structure in your application. Adjust the code according to your specific needs and Vue.js version.
