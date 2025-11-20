<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->bigIncrements('id');

            // relasi ke orders
            $table->foreignId('order_id')->constrained('orders')->onDelete('cascade');

            $table->string('metode_pembayaran')->nullable();
            $table->string('bukti_transfer')->nullable();

            $table->enum('status', ['menunggu konfirmasi', 'berhasil'])
                ->default('menunggu konfirmasi');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
