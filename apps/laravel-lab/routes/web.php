<?php

use App\Http\Controllers\ResourceController;
use App\Http\Controllers\Training\InfoController;
use App\Http\Controllers\Training\StakeholderController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});

Route::get('/training/info', [InfoController::class, 'index']);

Route::apiResource('/training/stakeholders', ResourceController::class);

// Route::get('/training/stakeholders', [StakeholderController::class, 'index'])->name('training.stakeholders.index');
// Route::get('/training/stakeholders/query', [StakeholderController::class, 'query'])->name('training.stakeholders.query');
// Route::get('/training/stakeholders/{stakeholder}', [StakeholderController::class, 'show'])->name('training.stakeholders.show')
// ->whereNumber('stakeholder');

// Route::post('/training/stakeholders/validate', [StakeholderController::class, 'store'])->name('training.stakeholders.store');
// Route::put('/training/stakeholders/{stakeholder}/validate', [StakeholderController::class, 'update'])->name('training.stakeholders.update')
// ->whereNumber('stakeholder');