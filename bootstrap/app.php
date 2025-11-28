<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

// Buat instance aplikasi Laravel & atur base path
return Application::configure(
    basePath: dirname(__DIR__)
)
    // Atur routing, pastikan path ke routes sudah benar sesuai folder
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )

    // Registrasi Middleware (tambahkan di sini jika perlu)
    ->withMiddleware(function (Middleware $middleware): void {
        // Contoh: $middleware->append(AuthMiddleware::class);
    })

    // Registrasi Exception handler (tambahkan di sini jika perlu)
    ->withExceptions(function (Exceptions $exceptions): void {
        // Contoh: $exceptions->handle(CustomException::class, fn () => ...);
    })

    ->create();
