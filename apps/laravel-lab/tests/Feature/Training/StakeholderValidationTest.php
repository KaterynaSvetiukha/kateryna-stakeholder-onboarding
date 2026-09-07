<?php

namespace Tests\Feature\Training;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Str;
use Tests\TestCase;

class StakeholderValidationTest extends TestCase
{
    private function validPayload(): array {
        return [
            'name' => 'Kateryna Svetiukha',
            'email' => 'kateryna@example.com',
            'role' => 'developer',
            'influence' => 5,
            'notes' => 'Some notes here',
        ];
    }

    public function test_valid_create_return_200_and_validated_data(): void
    {
        $response = $this->postJson('/training/stakeholders/validate', $this->validPayload());

        $response->assertStatus(200)->assertJsonPath('data.name', 'Kateryna Svetiukha');
    }

    public function test_valid_update_return_200(): void
    {
        $response = $this->putJson('/training/stakeholders/1/validate', $this->validPayload());

        $response->assertStatus(200);
    }
    
    public function test_missing_required_fields_returns_422(): void {
        $response = $this->postJson('/training/stakeholders/validate', []);

        $response->assertStatus(422)->assertJsonValidationErrors(['name', 'email', 'role', 'influence']);
    }

    public function test_malformed_email_returns_422(): void {
        $payload = $this->validPayload();
        $payload['email'] = 'not-an-email';

        $response = $this->postJson('/training/stakeholders/validate', $payload);

        $response->assertStatus(422)->assertJsonValidationErrors(['email']);
    }

    public function test_influence_out_of_bounds_returns_422(): void {
        $payloadLow = $this->validPayload();
        $payloadLow['influence'] = '0';
        $response = $this->postJson('/training/stakeholders/validate', $payloadLow);
        $response->assertStatus(422)->assertJsonValidationErrors(['influence']);

        $payloadHigh = $this->validPayload();
        $payloadHigh['influence'] = '6';
        $response = $this->postJson('/training/stakeholders/validate', $payloadHigh);
        $response->assertStatus(422)->assertJsonValidationErrors(['influence']);
    }

    public function test_long_name_and_notes_returns_422(): void {
        $payload = $this->validPayload();
        $payload['name'] = Str::random(150);
        $payload['notes'] = Str::random(1500);

        $response = $this->postJson('/training/stakeholders/validate', $payload);

        $response->assertStatus(422)->assertJsonValidationErrors(['name', 'notes']);
    }

    public function test_nullable_notes_returns_200(): void {
        $payload = $this->validPayload();
        $payload['notes'] = null;

        $response = $this->postJson('/training/stakeholders/validate', $payload);

        $response->assertStatus(200);
    }
}
