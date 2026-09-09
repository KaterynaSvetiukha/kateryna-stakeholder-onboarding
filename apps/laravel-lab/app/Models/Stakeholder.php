<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Stakeholder extends Model
{
    use HasFactory;

    protected $fillable = ['organization_id', 'name', 'email', 'role', 'influence', 'active', 'notes'];

    protected function casts(): array {
        return [
            'influence' => 'integer',
            'active' => 'boolean',
        ];
    }

    public function organization() {
        return $this->belongsTo(Organization::class);
    }

    public function scopeActive(Builder  $query): Builder {
        return $query->where('active', true);
    }

    public function scopeForRole(Builder  $query, string $role): Builder {
        return $query->where('role', $role);
    }

    public function scopeOrderedByInfluence(Builder  $query): Builder {
        return $query->orderByDesc('influence');
    }

    public function scopeSearch(Builder  $query, string $term): Builder {
        return $query->where(function (Builder $q) use ($term) {
            $q->where('name', 'like', "%{$term}%")
                ->orWhere('email', 'like', "%{$term}%");
        });
    }
}
