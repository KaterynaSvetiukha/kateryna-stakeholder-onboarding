<?php

namespace App\Http\Controllers\Training;

use App\Http\Controllers\Controller;
use App\Http\Requests\Training\StoreStakeholderRequest;
use App\Http\Requests\Training\UpdateStakeholderRequest;
use App\Models\Stakeholder;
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

    public function store(StoreStakeholderRequest $request) {
        return response()->json([
            'data' => $request->validated()
        ]);
    }

    public function update(UpdateStakeholderRequest $request, int $id) {
        $record = collect(self::ARRAY)->firstWhere('id', $id);

        if (!$record) {
            abort(404);
        }

        return response()->json([
            'data' => $request->validated()
        ]);
    }

    public function query(Request $request) {
        $query = Stakeholder::query();

        if ($request->boolean('active')) {
            $query->active();
        }

        if($request->filled('role')) {
            $query->forRole($request->role);
        }

        if ($request->filled('search')) {
            $query->search($request->search);
        }

        $data = $query->orderedByInfluence()->get();

        return response()->json([
            'data' => $data
        ]);
    }
}
