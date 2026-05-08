// =============================================
// ScholaPro – Quiz Setup
// =============================================

const user = requireAuth();
let selectedTime    = null;
let selectedSubject = null;
let selectedDiff    = 'easy';

// Build subject options
const soEl = document.getElementById('subject-options');
soEl.innerHTML = SUBJECTS.map(s =>
  `<div class="subj-opt" onclick="selectSubject('${s.id}', this)">
    <span class="sicon">${s.icon}</span>${s.name}
  </div>`
).join('');

function selectTime(mins, el) {
  selectedTime = mins;
  document.querySelectorAll('.time-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  checkReady();
}

function selectSubject(id, el) {
  selectedSubject = id;
  document.querySelectorAll('.subj-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  checkReady();
}

function selectDiff(diff, el) {
  selectedDiff = diff;
  document.querySelectorAll('.diff-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
}

function checkReady() {
  document.getElementById('start-quiz-btn').disabled = !(selectedTime && selectedSubject);
}

function startQuiz() {
  if (!selectedTime || !selectedSubject) return;
  const numQ = selectedTime === 10 ? 5 : selectedTime === 20 ? 10 : 20;

  // Save quiz config to session
  Session.set('quiz_config', {
    subject: selectedSubject,
    time: selectedTime,
    numQ: numQ,
    difficulty: selectedDiff,
    grade: user.grade,
  });

  window.location.href = 'quiz.html';
}
