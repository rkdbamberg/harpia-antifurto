<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StatusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('status')->insert([
            ['nome' => 'Novo', 'created_at' => now()],
            ['nome' => 'Ativo', 'created_at' => now()],
            ['nome' => 'Bloqueado', 'created_at' => now()],
            ['nome' => 'Excluído', 'created_at' => now()],
        ]);
    }
}
