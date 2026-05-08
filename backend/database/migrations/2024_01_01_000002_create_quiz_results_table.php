<?php
// database/migrations/2024_01_01_000002_create_quiz_results_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('subject_id');          // math, science, etc.
            $table->tinyInteger('score');           // correct answers
            $table->tinyInteger('total');           // total questions
            $table->tinyInteger('percentage');      // 0-100
            $table->unsignedSmallInteger('time_taken')->nullable(); // seconds
            $table->json('answers')->nullable();    // full answer details
            $table->timestamps();

            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_results');
    }
};
