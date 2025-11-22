<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Order;
use App\Models\TravelSchedule;

class AdminController extends Controller
{
    public function stats()
    {
        return response()->json([
            'users'  => User::count(),
            'travel' => TravelSchedule::count(),
            'orders' => Order::count(),
        ]);
    }
}
