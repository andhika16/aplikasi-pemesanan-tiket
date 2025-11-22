<?php

use Illuminate\Support\Facades\Route;


// Route::middleware(['auth', 'admin'])->group(function () {
//     Route::get('/admin/dashboard', function () {
//         return "Dashboard Admin";
//     });
// });

Route::get('/{any}', function () {
    return view('utama');
})->where('any', '^(?!api).*$');
