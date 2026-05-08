<?php
// app/Http/Controllers/AuthController.php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new student
     */
    public function register(Request $request): JsonResponse
    {
        $request->validate([
            'username' => 'required|string|min:2|max:50|unique:users',
            'password' => 'required|string|min:6',
            'grade'    => 'required|integer|between:8,12',
        ]);

        $user = User::create([
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'grade'    => $request->grade,
        ]);

        $token = $user->createToken('scholapro')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user'  => [
                'id'       => $user->id,
                'name'     => $user->username,
                'grade'    => $user->grade,
                'username' => $user->username,
            ],
        ], 201);
    }

    /**
     * Login student
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
            'grade'    => 'required|integer|between:8,12',
        ]);

        $user = User::where('username', $request->username)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'username' => ['The provided credentials are incorrect.'],
            ]);
        }

        // Optionally update grade on login
        if ($user->grade != $request->grade) {
            $user->update(['grade' => $request->grade]);
        }

        $token = $user->createToken('scholapro')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user'  => [
                'id'       => $user->id,
                'name'     => $user->username,
                'grade'    => $user->grade,
                'username' => $user->username,
            ],
        ]);
    }

    /**
     * Logout (revoke current token)
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully.']);
    }

    /**
     * Get current user profile
     */
    public function profile(Request $request): JsonResponse
    {
        $user = $request->user();
        return response()->json([
            'id'       => $user->id,
            'name'     => $user->username,
            'grade'    => $user->grade,
            'username' => $user->username,
            'quizzes'  => $user->quizResults()->count(),
            'avg_score'=> $user->quizResults()->avg('percentage') ?? 0,
        ]);
    }
}
