<?php

namespace Tests\Feature\Training;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class StakeholderRoutesTest extends TestCase
{
    public function test_list(): void
    {
        $response = $this->get(route('training.stakeholders.index'));

        $response->assertStatus(200)->assertJsonCount(3, 'data');
    }

    public function test_existing_id_returns_currect_record(): void
    {
        $response = $this->get(route('training.stakeholders.show', ['stakeholder' => 1]));

        $response->assertStatus(200)->assertJsonPath('data.id', 1);
    }

    public function test_missing_id_returns_404(): void {
        $response = $this->get(route('training.stakeholders.show', ['stakeholder' => 999]));
        $response->assertStatus(404);
    }

    public function test_invalid__id_returns_404(): void {
        $response = $this->get('/training/stakeholders/abc');
        $response->assertStatus(404);
    }

    public function text_named_routes_generate_currect_urls(): void {
        $this->assertEquals(url('/training/stakeholders'), route('training.stakeholders.index'));

        $this->assertEquals(url('/training/stakeholders/2'), route('training.stakeholders.show', ['stakeholder' => 2]));
    }
}
