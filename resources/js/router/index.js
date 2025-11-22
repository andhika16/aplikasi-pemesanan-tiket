import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/pelanggan/login.vue';
import Register from '../pages/pelanggan/register.vue';
import Dashboard from '../pages/pelanggan/Dashboard.vue';
import Booking from '../pages/pelanggan/Booking.vue';
import TravelTiket from '../pages/pelanggan/TravelTiket.vue';
const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/dashboard', component: Dashboard },
    { path: '/travel-tiket', component: TravelTiket },
    { path: '/booking/:id', component: Booking },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});
