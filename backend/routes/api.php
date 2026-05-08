<?php
// routes/api.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\MaterialController;

// Public routes
Route::post('/login',    [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Protected routes (requires Sanctum token)
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout',  [AuthController::class, 'logout']);
    Route::get('/profile',  [AuthController::class, 'profile']);

    // Quiz
    Route::post('/quiz/generate', [QuizController::class, 'generate']);
    Route::post('/quiz/result',   [QuizController::class, 'saveResult']);
    Route::get('/quiz/history',   [QuizController::class, 'history']);

    // Study Materials
    Route::get('/materials', [MaterialController::class, 'index']);

});
