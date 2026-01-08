<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

use App\Http\Controllers\UserController;
use App\Http\Controllers\ProfileController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);

    Route::middleware('role:admin')->group(function () {
        Route::apiResource('users', UserController::class);
    });

});

/*Route::get('/test-token', function () {
    
    $user = \App\Models\User::first();

    return [
        'class' => get_class($user),
        'has_method' => method_exists($user, 'createToken'),
        'traits' => class_uses($user),
    ];

});*/

