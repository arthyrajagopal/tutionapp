// =============================================
// ScholaPro – Active Quiz
// =============================================

const user   = requireAuth();
const config = Session.get('quiz_config');

if (!config) window.location.href = 'quiz-setup.html';

let questions     = [];
let currentIdx    = 0;
let score         = 0;
let selectedAns   = null;
let timerInterval = null;
let timeRemaining = (config?.time || 10) * 60;
let quizStarted   = Date.now();

// Update loading text
const subjectName = SUBJECTS.find(s => s.id === config.subject)?.name || config.subject;
document.getElementById('loading-text').textContent =
  `AI is generating ${config.numQ} ${config.difficulty} questions for Grade ${user.grade} ${subjectName}…`;

// Start quiz on load
loadQuiz();

async function loadQuiz() {
  updateTimerDisplay();

  try {
    // Try backend first
    let qs;
    try {
      const res = await API.generateQuiz(config.subject, config.grade, config.numQ, config.difficulty);
      qs = res.questions;
    } catch (backendErr) {
      // Fallback: call Anthropic directly
      try {
        qs = await API.generateQuizDirect(config.subject, user.grade, config.numQ, config.difficulty);
      } catch (aiErr) {
        // Final fallback: static questions
        const pool = FALLBACK_QUESTIONS[config.subject] || FALLBACK_QUESTIONS['math'];
        qs = [];
        for (let i = 0; i < config.numQ; i++) qs.push(pool[i % pool.length]);
      }
    }

    questions = qs;
    renderQuestion();
    startTimer();

  } catch (err) {
    document.getElementById('quiz-content').innerHTML =
      `<div class="empty-state">Failed to load quiz. <a href="quiz-setup.html">Try again</a></div>`;
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m  = Math.floor(timeRemaining / 60);
  const s  = timeRemaining % 60;
  const el = document.getElementById('quiz-timer');
  el.textContent = `⏱ ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  el.classList.toggle('warn', timeRemaining < 60);
}

function renderQuestion() {
  const q     = questions[currentIdx];
  const total = questions.length;
  const pct   = (currentIdx / total) * 100;

  document.getElementById('quiz-progress-bar').style.width = pct + '%';
  document.getElementById('quiz-prog-text').textContent = `Question ${currentIdx + 1} of ${total}`;
  selectedAns = null;

  document.getElementById('quiz-content').innerHTML = `
    <div class="question-card fade-in">
      <div class="q-meta">
        <span class="q-num">Q${currentIdx + 1}</span>
        <span class="q-subject-badge">${subjectName}</span>
      </div>
      <div class="question-text">${q.question}</div>
      <div class="options-list">
        ${q.options.map((opt, i) => `
          <button class="option-btn" onclick="selectOption(${i}, this)" id="opt-${i}">
            <span class="opt-label">${String.fromCharCode(65 + i)}</span>
            <span>${opt}</span>
          </button>`).join('')}
      </div>
      <div class="explanation-box" id="exp-box">
        <strong>Explanation:</strong> ${q.explanation || ''}
      </div>
    </div>
    <div class="quiz-actions">
      <button class="btn btn-next" id="btn-next" onclick="nextQuestion()" disabled>
        ${currentIdx < questions.length - 1 ? 'Next Question →' : 'Finish Quiz ✓'}
      </button>
    </div>`;
}

function selectOption(idx, el) {
  if (selectedAns !== null) return;
  selectedAns = idx;

  const q = questions[currentIdx];
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === idx && idx !== q.answer) btn.classList.add('wrong');
  });

  if (idx === q.answer) score++;
  document.getElementById('exp-box').style.display = 'block';
  document.getElementById('btn-next').disabled = false;

  // Save answer for review
  const answers = Session.get('quiz_answers') || [];
  answers.push({ question: q.question, options: q.options, correct: q.answer, chosen: idx, explanation: q.explanation });
  Session.set('quiz_answers', answers);
}

function nextQuestion() {
  currentIdx++;
  if (currentIdx >= questions.length) {
    finishQuiz();
    return;
  }
  renderQuestion();
}

function finishQuiz() {
  clearInterval(timerInterval);

  const total     = questions.length;
  const pct       = Math.round((score / total) * 100);
  const timeTaken = Math.round((Date.now() - quizStarted) / 1000);

  // Save to history
  const history = Session.get('quiz_history') || [];
  history.push({
    subject: config.subject,
    score, total,
    pct,
    numQ: total,
    grade: user.grade,
    difficulty: config.difficulty,
    timeTaken,
    date: new Date().toLocaleDateString(),
  });
  Session.set('quiz_history', history);

  // Save results for results page
  Session.set('quiz_result', { score, total, pct, subject: config.subject });

  window.location.href = 'results.html';
}

function exitQuiz() {
  if (confirm('Exit quiz? Your progress will be lost.')) {
    clearInterval(timerInterval);
    window.location.href = 'dashboard.html';
  }
}
