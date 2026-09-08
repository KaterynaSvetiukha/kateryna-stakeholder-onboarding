<?php

namespace Database\Factories;

use App\Models\Organization;
use App\Models\Stakeholder;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Stakeholder>
 */
class StakeholderFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'organization_id' => Organization::factory(), // фабрика автоматично створить нову організацію, якщо не передали organization_id
            'name' => fake()->name(),
            'email' => fake()->email(),
            'role' => fake()->randomElement(['manager', 'developer', 'client']),
            'influence' => fake()->numberBetween(1, 5),
            'active' => fake()->boolean(80), // З ймовірністю 80% буде true
            'notes' => fake()->sentence(),
        ];
    }
}
