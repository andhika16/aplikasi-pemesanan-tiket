import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/Login.vue';
import Register from '../pages/Register.vue';
import Dashboard from '../pages/Dashboard.vue';
import Booking from '../pages/Booking.vue';
import TravelTiket from '../pages/TravelTiket.vue';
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
