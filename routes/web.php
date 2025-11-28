<?php

use Illuminate\Support\Facades\Route;

// route '/' untuk halaman login Vue
Route::get('/', function () {
    return view('layouts.user'); // pastikan file ini ada dan letaknya benar
});

