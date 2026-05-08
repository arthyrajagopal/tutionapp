<?php
// app/Models/User.php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'username',
        'password',
        'grade',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'grade' => 'integer',
    ];

    public function quizResults()
    {
        return $this->hasMany(QuizResult::class);
    }
}
