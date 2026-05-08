<?php
// app/Http/Controllers/QuizController.php

namespace App\Http\Controllers;

use App\Models\QuizResult;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Http;

class QuizController extends Controller
{
    /**
     * Generate quiz questions using Claude AI
     */
    public function generate(Request $request): JsonResponse
    {
        $request->validate([
            'subject'       => 'required|string|in:math,science,english,history,geography',
            'grade'         => 'required|integer|between:8,12',
            'num_questions' => 'required|integer|between:5,20',
            'difficulty'    => 'required|string|in:easy,medium,hard',
        ]);

        $subjectMap = [
            'math'      => 'Mathematics',
            'science'   => 'Science',
            'english'   => 'English Language',
            'history'   => 'History',
            'geography' => 'Geography',
        ];

        $subjectName = $subjectMap[$request->subject];
        $numQ        = $request->num_questions;
        $grade       = $request->grade;
        $difficulty  = $request->difficulty;

        $prompt = <<<EOT
Generate exactly {$numQ} multiple choice quiz questions for a Grade {$grade} student on the subject: {$subjectName}.
Difficulty level: {$difficulty}.

Return ONLY a valid JSON array. No markdown, no explanation, no code blocks.
Each question object must have:
- "question": string (the question text)
- "options": array of exactly 4 strings (answer choices, without labels like A/B/C/D)
- "answer": integer 0-3 (index of the correct option in the options array)
- "explanation": string (1-2 sentence explanation of why the answer is correct)
EOT;

        try {
            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'x-api-key'    => config('services.anthropic.key'),
                'anthropic-version' => '2023-06-01',
            ])->post('https://api.anthropic.com/v1/messages', [
                'model'      => 'claude-sonnet-4-20250514',
                'max_tokens' => 3000,
                'messages'   => [
                    ['role' => 'user', 'content' => $prompt]
                ],
            ]);

            if (!$response->successful()) {
                throw new \Exception('Anthropic API error: ' . $response->body());
            }

            $content = collect($response->json('content'))->pluck('text')->implode('');
            // Strip markdown code fences if present
            $content = preg_replace('/```json|```/', '', $content);
            $content = trim($content);
            // Extract JSON array
            $start = strpos($content, '[');
            $end   = strrpos($content, ']');
            if ($start !== false && $end !== false) {
                $content = substr($content, $start, $end - $start + 1);
            }

            $questions = json_decode($content, true);

            if (!$questions || !is_array($questions)) {
                throw new \Exception('Failed to parse AI response');
            }

            return response()->json([
                'questions' => $questions,
                'meta' => [
                    'subject'    => $request->subject,
                    'grade'      => $grade,
                    'difficulty' => $difficulty,
                    'total'      => count($questions),
                ],
            ]);

        } catch (\Exception $e) {
            // Return fallback questions from database or static
            \Log::warning('Quiz generation failed: ' . $e->getMessage());
            return response()->json([
                'error'     => 'AI generation failed, using fallback questions.',
                'questions' => $this->getFallbackQuestions($request->subject, $numQ),
            ], 200);
        }
    }

    /**
     * Save quiz result
     */
    public function saveResult(Request $request): JsonResponse
    {
        $request->validate([
            'subject_id' => 'required|string',
            'score'      => 'required|integer|min:0',
            'total'      => 'required|integer|min:1',
            'time_taken' => 'nullable|integer',
            'answers'    => 'nullable|array',
        ]);

        $percentage = round(($request->score / $request->total) * 100);

        $result = QuizResult::create([
            'user_id'    => $request->user()->id,
            'subject_id' => $request->subject_id,
            'score'      => $request->score,
            'total'      => $request->total,
            'percentage' => $percentage,
            'time_taken' => $request->time_taken,
            'answers'    => json_encode($request->answers ?? []),
        ]);

        return response()->json([
            'message'    => 'Result saved.',
            'result_id'  => $result->id,
            'percentage' => $percentage,
        ], 201);
    }

    /**
     * Get quiz history for current user
     */
    public function history(Request $request): JsonResponse
    {
        $results = $request->user()
            ->quizResults()
            ->orderByDesc('created_at')
            ->limit(20)
            ->get(['id', 'subject_id', 'score', 'total', 'percentage', 'time_taken', 'created_at']);

        return response()->json(['history' => $results]);
    }

    /**
     * Static fallback questions
     */
    private function getFallbackQuestions(string $subject, int $count): array
    {
        $bank = [
            'math' => [
                ['question'=>'What is x if 2x + 6 = 14?','options'=>['3','4','5','6'],'answer'=>1,'explanation'=>'Subtract 6: 2x=8, x=4.'],
                ['question'=>'Area of circle radius 5?','options'=>['25π','10π','5π','50π'],'answer'=>0,'explanation'=>'A=πr²=25π.'],
                ['question'=>'Simplify: 3x+5x−2x','options'=>['6x','8x','10x','4x'],'answer'=>0,'explanation'=>'(3+5−2)x=6x.'],
                ['question'=>'15% of 200?','options'=>['25','30','35','40'],'answer'=>1,'explanation'=>'15/100×200=30.'],
                ['question'=>'Solve y/4=7','options'=>['21','28','32','11'],'answer'=>1,'explanation'=>'y=7×4=28.'],
            ],
            'science' => [
                ['question'=>'Chemical symbol for Gold?','options'=>['Go','Gd','Au','Ag'],'answer'=>2,'explanation'=>'Au from Latin Aurum.'],
                ['question'=>'What keeps planets in orbit?','options'=>['Magnetism','Nuclear','Gravity','Friction'],'answer'=>2,'explanation'=>'Gravity provides centripetal force.'],
                ['question'=>'Powerhouse of the cell?','options'=>['Nucleus','Ribosome','Mitochondria','Chloroplast'],'answer'=>2,'explanation'=>'Mitochondria produce ATP.'],
                ['question'=>'Water boiling point at sea level?','options'=>['90°C','95°C','100°C','105°C'],'answer'=>2,'explanation'=>'100°C at standard pressure.'],
                ['question'=>"Newton's 2nd Law?", 'options'=>['F=ma','E=mc²','PV=nRT','F=mv'],'answer'=>0,'explanation'=>'Force = mass × acceleration.'],
            ],
        ];

        $pool   = $bank[$subject] ?? $bank['math'];
        $result = [];
        for ($i = 0; $i < $count; $i++) {
            $result[] = $pool[$i % count($pool)];
        }
        return $result;
    }
}
