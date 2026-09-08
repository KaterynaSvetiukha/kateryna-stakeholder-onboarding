<?php

namespace Tests\Feature\Training;

use App\Models\Organization;
use App\Models\Stakeholder;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DatabaseSchemaTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeder_creates_correct_row_counts(): void
    {
        $this->seed();

        $this->assertDatabaseCount('organizations', 3);$this->assertDatabaseCount('stakeholders', 15);
    }

    public function test_unique_email_constraint_throw_exception(): void
    {
        $org = Organization::factory()->create();

        Stakeholder::factory()->create([
            'organization_id' => $org->id,
            'email' => 'example@email.com'
        ]);

        $this->expectException(QueryException::class);

        Stakeholder::factory()->create([
            'organization_id' => $org->id,
            'email' => 'example@email.com'
        ]);
    }

    public function test_restrict_on_delete_foreign_key_constraint(): void
    {
        $org = Organization::factory()->create();
        
        Stakeholder::factory()->create([
            'organization_id' => $org->id
        ]);

        $this->expectException(QueryException::class);

        $org->delete();
    }
}
