<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->unsignedTinyInteger('role')->default(3);      // 1=Administrador, 2=Colaborador, 3=Usuário
            $table->unsignedTinyInteger('status_id')->default(1); // 1=Novo, 2=Habilitado, 3=Bloqueado, 4=Excluído
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'status_id']);
        });
    }
};
