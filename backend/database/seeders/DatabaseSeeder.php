<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        /* Step 2 Created: Seed Roles */
        $adminRole = \App\Models\Role::create([
            'role_name' => 'admin',
            'role_description' => 'System Administrator'
        ]);

        $userRole = \App\Models\Role::create([
            'role_name' => 'user',
            'role_description' => 'Standard User'
        ]);

        /* Step 2 Created: Seed Admin User */
        $adminUser = User::create([
            'first_name' => 'Admin',
            'middle_name' => 'System',
            'last_name' => 'User',
            'username' => 'admin',
            'email' => 'admin@minidb.com',
            'password' => \Illuminate\Support\Facades\Hash::make('password'),
        ]);

        $adminUser->roles()->attach($adminRole->id);
    }
}
