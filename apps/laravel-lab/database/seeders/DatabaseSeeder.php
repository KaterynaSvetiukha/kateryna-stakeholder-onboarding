<?php

namespace Database\Seeders;

use App\Models\Organization;
use App\Models\Stakeholder;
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

        Organization::factory(3)->has(Stakeholder::factory()->count(5))->create();
    }
}
