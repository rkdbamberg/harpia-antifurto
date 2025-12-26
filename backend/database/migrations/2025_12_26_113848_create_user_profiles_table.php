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
        Schema::create('user_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->date('nascimento')->nullable();

            $table->string('cpf_cnpj', 14)->nullable();
            $table->string('telefone', 11)->nullable();

            $table->string('cep', 8)->nullable();
            $table->string('logradouro', 100)->nullable();
            $table->string('bairro', 30)->nullable();
            $table->string('numero', 10)->nullable();
            $table->string('complemento', 30)->nullable();

            $table->unsignedBigInteger('cidade_id')->nullable();
            $table->unsignedBigInteger('estado_id')->nullable();

            $table->unsignedBigInteger('pais_id')->default(1); // Brasil

            $table->string('imagem', 100)->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_profiles');
    }
};
