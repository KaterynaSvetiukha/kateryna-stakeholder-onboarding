<?php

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

Route::get('/training/stakeholders', [StakeholderController::class, 'index'])->name('training.stakeholders.index');
Route::get('/training/stakeholders/{stakeholder}', [StakeholderController::class, 'show'])->name('training.stakeholders.show')
->whereNumber('stakeholder');