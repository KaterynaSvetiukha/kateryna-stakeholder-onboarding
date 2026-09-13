<?php

namespace Tests\Feature\Training;

use App\Models\Organization;
use App\Models\Stakeholder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class StakeholderCrudTest extends TestCase
{
    use RefreshDatabase;
    protected function setUp(): void
    {
        parent::setUp();
        $this->org = Organization::factory()->create();
    }

    public function test_index_pagination(): void
    {
        Stakeholder::factory()->count(15)->create(['organization_id' => $this->org->id, 'role' => 'manager',]);
        $response = $this->getJson('/training/stakeholders?role=manager');

        $response->assertStatus(200)
        ->assertJsonPath('per_page', 10)
        ->assertJsonStructure(['data', 'links']);

        $this->assertStringContainsString('role=manager', $response->json('links.next') ?? $response->json('next_page_url'));
    }

    public function test_filters_can_be_combined(): void
    {
        Stakeholder::factory()->create(['name' => 'John', 'role' => 'manager', 'organization_id' => $this->org->id]);
        Stakeholder::factory()->create(['name' => 'John', 'role' => 'client', 'organization_id' => $this->org->id]);
        Stakeholder::factory()->create(['name' => 'Jane', 'role' => 'manager', 'organization_id' => $this->org->id]);

        $response =$this->getJson('/training/stakeholders?search=John&role=manager');

        $response->assertStatus(200);
        $this->assertCount(1,$response->json('data'));
        $this->assertEquals('manager',$response->json('data.0.role'));
    }

    public function test_store_created_valid_and_returns_201(): void {
        $payload = [
            'organization_id' => $this->org->id,
            'name' => 'New User',
            'email' => 'new@test.com',
            'role' => 'developer',
            'influence' => 4,
        ];

        $response = $this->postJson('/training/stakeholders', $payload);

        $response->assertStatus(201)->assertJsonPath('name', 'New User')
        ->assertJsonStructure(['organization']);

        $this->assertDatabaseHas('stakeholders', ['email' => 'new@test.com']);
    }

    public function test_store_created_invalid(): void {
        $response = $this->postJson('/training/stakeholders', []);

        $response->assertStatus(422)->assertJsonValidationErrors(['organization_id', 'name', 'email', 'role']);
    }

    public function test_show_returns_record_or_404(): void {
        $stakeholder = Stakeholder::factory()->create(['organization_id' =>$this->org->id]);

        $this->getJson('/training/stakeholders/' .$stakeholder->id)
             ->assertStatus(200)
             ->assertJsonPath('name', $stakeholder->name);

        $this->getJson('/training/stakeholders/999')
             ->assertStatus(404);
    }

    public function test_update_created_valid_and_returns_201(): void {
        $stakeholder = Stakeholder::factory()->create([
            'organization_id' => $this->org->id,
            'name' => 'Old Name',
        ]);

        $payload = [
            'organization_id' => $this->org->id,
            'name' => 'New Name',
            'email' => $stakeholder->email,
            'role' => 'developer',
            'influence' => 4,
        ];

        $response = $this->putJson('/training/stakeholders/' .$stakeholder->id, $payload);

        $response->assertStatus(200)->assertJsonPath('name', 'New Name');

        $this->assertDatabaseHas('stakeholders', ['name' => 'New Name']);
    }

    public function test_destroy_deletes_record_and_returns_204(): void {
        $stakeholder = Stakeholder::factory()->create(['organization_id' =>$this->org->id]);

        $this->deleteJson('/training/stakeholders/' .$stakeholder->id)
             ->assertStatus(204);

        $this->assertDatabaseMissing('stakeholders', ['id' =>$stakeholder->id]);
    }
}
