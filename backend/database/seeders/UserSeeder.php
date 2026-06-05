<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeders.
     */
    public function run(): void
    {
        $dados = [
            [
                'name' => 'Admin User',
                'email' => 'admin@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 1,
                'status_id' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Usuário Comum',
                'email' => 'user@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 2,
                'status_id' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Usuário Novo',
                'email' => 'novo@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 2,
                'status_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Usuário Bloqueado',
                'email' => 'blocked@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 2,
                'status_id' => 3,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Usuário Excluído',
                'email' => 'deleted@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 2,
                'status_id' => 4,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Gerente do Sistema',
                'email' => 'manager@harpia.com',
                'password' => Hash::make('harpia12'),
                'role_id' => 3,
                'status_id' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ];

        foreach ($dados as $dado) {
            DB::table('users')->insert($dado);
        }
    }
}