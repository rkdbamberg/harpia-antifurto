<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Run the database seeders.
     */
    public function run(): void
    {
        DB::table('users')->insert([
            'name' => Str::random(10),
            'email' => Str::random(10).'@ligeiro.com',
            'password' => Hash::make('password'),
            'role_id' => rand(1, 3),
            'status_id' => rand(1, 4),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}