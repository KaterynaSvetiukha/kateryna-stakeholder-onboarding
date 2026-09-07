<?php

namespace App\Http\Controllers\Training;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class StakeholderController extends Controller
{
    private const ARRAY = [
        ['id' => 1, 'name' => 'Олена Петренко', 'role' => 'Manager'],
        ['id' => 2, 'name' => 'Максим Коваленко', 'role' => 'Developer'],
        ['id' => 3, 'name' => 'Ірина Бойко', 'role' => 'Designer'],
    ];
    public function index() {
        return response()->json([
            'data' => self::ARRAY
        ]);
    }

    public function show(int $stakeholder) {
        $record = collect(self::ARRAY)->firstWhere('id', $stakeholder);

        if(!$record) {
            abort(404);
        }

        return response()->json([
            'data' => $record
        ]);
    }
}
