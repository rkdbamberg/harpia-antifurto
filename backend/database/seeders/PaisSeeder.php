<?php

namespace Database\Seeders;

use App\Models\Pais;
use Illuminate\Database\Seeder;

class PaisSeeder extends Seeder
{
    public function run(): void
    {
        Pais::updateOrCreate(
            ['codigo' => 'BR'],
            [
                'nome'   => 'Brasil',
                'ddi'    => '55',
                'idioma' => 'pt_BR',
            ]
        );

        Pais::updateOrCreate(
            ['codigo' => 'PT'],
            [
                'nome'   => 'Portugal',
                'ddi'    => '351',
                'idioma' => 'pt_PT',
            ]
        );
    }
}
