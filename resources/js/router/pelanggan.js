import LoginPage from '../pages/pelanggan/login.vue';
import RegisterPage from '../pages/pelanggan/register.vue';
import Dashboard from '../pages/pelanggan/Dashboard.vue';
import Booking from '../pages/pelanggan/Booking.vue';
import TravelTiket from '../pages/pelanggan/TravelTiket.vue';

export default [
    { path: '/login', component: LoginPage },
    { path: '/register', component: RegisterPage },

    {
        path: '/dashboard',
        component: Dashboard,
        meta: { requiresAuth: true, role: 'penumpang' },
    },
    {
        path: '/travel-tiket',
        component: TravelTiket,
        meta: { requiresAuth: true, role: 'penumpang' },
    },
    {
        path: '/booking/:id',
        component: Booking,
        meta: { requiresAuth: true, role: 'penumpang' },
    },
];
