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
        Schema::table('user_profiles', function (Blueprint $table) {

            if (Schema::hasColumn('user_profiles', 'cidade')) {
                $table->dropColumn('cidade');
            }

            if (!Schema::hasColumn('user_profiles', 'pais_id')) {
                $table->foreignId('pais_id')
                    ->nullable()
                    ->after('complemento')
                    ->constrained('paises');
            }

            if (!Schema::hasColumn('user_profiles', 'estado_id')) {
                $table->foreignId('estado_id')
                    ->nullable()
                    ->after('pais_id')
                    ->constrained('estados');
            }

            if (!Schema::hasColumn('user_profiles', 'cidade_id')) {
                $table->foreignId('cidade_id')
                    ->nullable()
                    ->after('estado_id')
                    ->constrained('cidades');
            }
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_profiles', function (Blueprint $table) {

            if (Schema::hasColumn('user_profiles', 'cidade_id')) {
                $table->dropForeign(['cidade_id']);
                $table->dropColumn('cidade_id');
            }

            if (Schema::hasColumn('user_profiles', 'estado_id')) {
                $table->dropForeign(['estado_id']);
                $table->dropColumn('estado_id');
            }

            if (Schema::hasColumn('user_profiles', 'pais_id')) {
                $table->dropForeign(['pais_id']);
                $table->dropColumn('pais_id');
            }

            // recria cidade antiga se quiser
            // $table->string('cidade')->nullable();
        });
    }
};
