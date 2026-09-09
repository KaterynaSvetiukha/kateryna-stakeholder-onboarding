<?php

namespace Tests\Feature\Training;

use App\Models\Organization;
use App\Models\Stakeholder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class StakeholderQueryTest extends TestCase
{
    use RefreshDatabase;
    protected function setUp(): void
    {
        parent::setUp();
        $this->org = Organization::factory()->create();
    }

    public function test_mass_assignment_and_casts_work_correctly(): void {
        $stakeholder = Stakeholder::create([
            'organization_id' => $this->org->id,
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'role' => 'developer',
            'influence' => '5',
            'active' => 1,
        ]);

        $this->assertDatabaseHas('stakeholders', ['email' => 'john@example.com']);

        $this->assertIsInt($stakeholder->influence);
        $this->assertIsBool($stakeholder->active);
        $this->assertTrue($stakeholder->active);
    }

    public function test_combined_scopes_work_together(): void {
        Stakeholder::factory()->create(['name' => 'Anna', 'role' => 'manager', 'active' => true, 'influence' => 5]);
        Stakeholder::factory()->create(['name' => 'Anna', 'role' => 'manager', 'active' => false, 'influence' => 4]);
        Stakeholder::factory()->create(['name' => 'Anna', 'role' => 'client', 'active' => true, 'influence' => 3]);
        Stakeholder::factory()->create(['name' => 'Bob', 'role' => 'manager', 'active' => true, 'influence' => 2]);

        $response = $this->getJson('/training/stakeholders/query?active=true&role=manager&search=anna');

        $response->assertJsonCount(1, 'data')
                 ->assertJsonPath('data.0.influence', 5);
    }

    public function test_empty_search(): void {
        Stakeholder::factory()->count(5)->create();

        $response = $this->getJson('/training/stakeholders/query?search=');
        $response->assertJsonCount(5, 'data');
    }

    public function test_ordered_by_influence_scope_applied_always(): void {
        Stakeholder::factory()->create(['name' => 'Low', 'influence' => 1]);
        Stakeholder::factory()->create(['name' => 'High', 'influence' => 5]);
        Stakeholder::factory()->create(['name' => 'Medium', 'influence' => 3]);

        $response = $this->getJson('/training/stakeholders/query');
        $response->assertJsonPath('data.0.name', 'High')
        ->assertJsonPath('data.1.name', 'Medium')
        ->assertJsonPath('data.2.name', 'Low');
    }

    public function test_scope_search(): void {
        Stakeholder::factory()->create(['name' => 'Alice Smith', 'email' => 'alice@test.com']);
        Stakeholder::factory()->create(['name' => 'Bob Jones', 'email' => 'BOBBY@example.com']);
        Stakeholder::factory()->create(['name' => 'Charlie', 'email' => 'charlie@smith.com']);

        $this->getJson('/training/stakeholders/query?search=smith')->assertJsonCount(2, 'data');
        $this->getJson('/training/stakeholders/query?search=bobby')->assertJsonCount(1, 'data');
        $this->getJson('/training/stakeholders/query?search=alice')->assertJsonCount(1, 'data');
    }
}
