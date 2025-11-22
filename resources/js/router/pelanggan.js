
import Dashboard from '../pages/pelanggan/Dashboard.vue';
import Booking from '../pages/pelanggan/Booking.vue';
import TravelTiket from '../pages/pelanggan/TravelTiket.vue';

export default [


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
