<?php

namespace App\Http\Controllers;

use App\Http\Requests\Training\StoreStakeholderRequest;
use App\Http\Requests\Training\UpdateStakeholderRequest;
use App\Models\Stakeholder;
use Illuminate\Http\Request;

class ResourceController extends Controller
{
    public function index(Request $request)
    {
        $query = Stakeholder::with('organization');

        if($request->filled('role')) {
            $query->forRole($request->role);
        }

        if($request->boolean('active')) {
            $query->active();
        }

        if($request->filled('search')) {
            $query->search($request->search);
        }

        if($request->filled('organization_id')) {
            $query->where('organization_id', $request->organization_id);
        }

        return $query->orderedByInfluence()->paginate(10)->withQueryString();
    }

    public function store(StoreStakeholderRequest $request)
    {
        $stakeholder = Stakeholder::create($request->validated());
        return response()->json($stakeholder->load('organization'), 201);
    }

    public function show(Stakeholder $stakeholder)
    {
        return response()->json($stakeholder->load('organization'));
    }

    public function update(UpdateStakeholderRequest $request, Stakeholder $stakeholder)
    {
        $stakeholder->update($request->validated());

        return response()->json($stakeholder->load('organization'), 200);
    }

    public function destroy(Stakeholder $stakeholder)
    {
        $stakeholder->delete();
        return response()->json(null, 204);
    }
}
