<?php

namespace Tests\Feature\Training;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class HealthTest extends TestCase
{
    /**
     * A basic feature test example.
     */
    public function test_health_endpoint_returns_200_and_exact_json(): void
    {
        $response = $this->get('/health');

        $response->assertStatus(200)->assertExactJson(['status' => 'ok']);
    }

    public function test_health_endpoint_returns_200_and_contains_laravel(): void
    {
        $response = $this->get('/training/info');

        $response->assertStatus(200)->assertSee('Laravel');
    }

    public function test_unknown_endpoint_return_404(): void
    {
        $response = $this->get('/training/missing');

        $response->assertStatus(404);
    }
}
