// =============================================
// ScholaPro – Results Page
// =============================================

const user    = requireAuth();
const result  = Session.get('quiz_result');
const answers = Session.get('quiz_answers') || [];

if (!result) window.location.href = 'dashboard.html';

const { score, total, pct, subject } = result;

document.getElementById('final-score').textContent = score;
document.getElementById('final-out').textContent   = 'out of ' + total;
document.getElementById('r-correct').textContent   = score;
document.getElementById('r-wrong').textContent     = total - score;
document.getElementById('r-pct').textContent       = pct + '%';

// Emoji & label
let emoji, label, sub;
if (pct >= 85) {
  emoji = '🌟'; label = 'Excellent!';       sub = 'Outstanding! You clearly know your stuff.';
} else if (pct >= 65) {
  emoji = '👍'; label = 'Good Work!';       sub = 'Solid effort! A bit more revision and you\'ll ace it.';
} else if (pct >= 40) {
  emoji = '📚'; label = 'Keep Studying!';   sub = 'Don\'t give up — more practice makes perfect.';
} else {
  emoji = '💪'; label = 'You Can Do It!';   sub = 'Review your notes and try again. You\'ve got this!';
}
document.getElementById('results-emoji').textContent = emoji;
document.getElementById('score-label').textContent   = label;
document.getElementById('score-sub').textContent     = sub;

// Answer Review
const reviewEl = document.getElementById('review-list');
if (answers.length === 0) {
  reviewEl.innerHTML = '<p style="color:var(--text2);font-size:13px">No answers recorded.</p>';
} else {
  reviewEl.innerHTML = answers.map((a, i) => {
    const isCorrect = a.chosen === a.correct;
    return `<div class="review-item ${isCorrect ? 'correct-item' : 'wrong-item'}">
      <div class="ri-q">${i + 1}. ${a.question}</div>
      <div class="ri-ans">
        Your answer: <span class="${isCorrect ? 'ri-correct' : 'ri-wrong'}">${a.options[a.chosen] || '—'}</span>
        ${!isCorrect ? `| Correct: <span class="ri-correct">${a.options[a.correct]}</span>` : ''}
      </div>
      ${a.explanation ? `<div class="ri-ans" style="margin-top:4px;color:var(--text2)">${a.explanation}</div>` : ''}
    </div>`;
  }).join('');
}

// Clear quiz state
Session.remove('quiz_answers');
Session.remove('quiz_result');
