/**
 * Passenger (Penumpang) Routes
 * All routes require authentication and 'penumpang' role
 */

import Dashboard from '../pages/pelanggan/Dashboard.vue';
import Booking from '../pages/pelanggan/Booking.vue';
import TravelTiket from '../pages/pelanggan/TravelTiket.vue';
import { requirePassenger } from './middleware/role';

const passengerRoutes = [
    {
        path: '/dashboard',
        name: 'passenger.dashboard',
        component: Dashboard,
        meta: { 
            requiresAuth: true, 
            role: 'penumpang',
            title: 'Dashboard - Penumpang'
        },
        beforeEnter: requirePassenger
    },
    {
        path: '/travel-tiket',
        name: 'passenger.tickets',
        component: TravelTiket,
        meta: { 
            requiresAuth: true, 
            role: 'penumpang',
            title: 'Tiket Saya'
        },
        beforeEnter: requirePassenger
    },
    {
        path: '/booking/:id',
        name: 'passenger.booking',
        component: Booking,
        meta: { 
            requiresAuth: true, 
            role: 'penumpang',
            title: 'Booking Tiket'
        },
        beforeEnter: requirePassenger
    },
    {
        path: '/my-orders',
        name: 'passenger.orders',
        component: TravelTiket, // Reusing TravelTiket component
        meta: { 
            requiresAuth: true, 
            role: 'penumpang',
            title: 'Pesanan Saya'
        },
        beforeEnter: requirePassenger
    },
    {
        path: '/profile',
        name: 'passenger.profile',
        component: Dashboard, // Create a Profile component later
        meta: { 
            requiresAuth: true, 
            role: 'penumpang',
            title: 'Profil Saya'
        },
        beforeEnter: requirePassenger
    }
];

export default passengerRoutes;
