<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

use App\Http\Controllers\UserController;
use App\Http\Controllers\ProfileController;

use App\Models\Pais;
use App\Models\Estado;
use App\Models\Cidade;

use App\Http\Controllers\RoleController;
use App\Http\Controllers\StatusController;

// Rotas Públicas ----------------------------------------------

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::get('/paises', fn () =>
    Pais::orderBy('nome')->get()
);

Route::get('/paises/{pais}/estados', fn ($paisId) =>
    Estado::where('pais_id', $paisId)
        ->orderBy('nome')
        ->get()
);

Route::get('/estados/{estado}/cidades', fn ($estadoId) =>
    Cidade::where('estado_id', $estadoId)
        ->orderBy('nome')
        ->get()
);

Route::get('/roles', [RoleController::class, 'index']);
Route::get('/status', [StatusController::class, 'index']);

// Rotas Protegidas ----------------------------------------------

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/roles', function () {
        return \App\Models\Role::all();
    });

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::post('/profile', [ProfileController::class, 'update']);

});

Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::apiResource('users', UserController::class);
});



