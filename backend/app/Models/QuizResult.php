<?php
// app/Models/QuizResult.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizResult extends Model
{
    protected $fillable = [
        'user_id',
        'subject_id',
        'score',
        'total',
        'percentage',
        'time_taken',
        'answers',
    ];

    protected $casts = [
        'score'      => 'integer',
        'total'      => 'integer',
        'percentage' => 'integer',
        'time_taken' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
