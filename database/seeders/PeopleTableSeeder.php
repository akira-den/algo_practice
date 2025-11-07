<?php

namespace Database\Seeders;

use App\Models\Person;
use Database\Factories\PersoneFactory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PeopleTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Person::factory(10)->create();
    }
}
