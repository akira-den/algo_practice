<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Model>
 */
class BoardFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'person_id' => fake()->numberBetween(1,10),
            'title' => fake()->sentence(rand(1,4)),
            'message' => fake()->realText(100),
            'created_at' => now(),
            'updated_at' => $this->faker->dateTimeBetween('-10days','0days'),
        ];
    }
}
