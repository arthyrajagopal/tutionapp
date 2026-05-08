// =============================================
// ScholaPro – Dashboard
// =============================================

const user = requireAuth();

document.getElementById('grade-badge').textContent  = 'Grade ' + user.grade;
document.getElementById('grade-pill').textContent   = 'Grade ' + user.grade;
document.getElementById('welcome-name').textContent = user.name;
document.getElementById('user-name-display').textContent = user.name;
document.getElementById('user-avatar').textContent  = user.name.substring(0,2).toUpperCase();

// Load stats from session history
const history = Session.get('quiz_history') || [];
const total   = history.length;
document.getElementById('stat-quizzes').textContent = total;

if (total > 0) {
  const avg = Math.round(history.reduce((s, q) => s + q.pct, 0) / total);
  document.getElementById('stat-avg').textContent = avg + '%';
}

// Recent activity
const actEl = document.getElementById('recent-activity');
if (history.length === 0) {
  actEl.innerHTML = '<div class="empty-state">No quizzes taken yet. Start your first revision! 🚀</div>';
} else {
  const recent = [...history].reverse().slice(0, 5);
  actEl.innerHTML = recent.map(q => {
    const color = q.pct >= 80 ? 'green' : q.pct >= 50 ? 'gold' : 'red';
    const subj = SUBJECTS.find(s => s.id === q.subject);
    return `<div class="activity-item">
      <div class="a-icon">${subj?.icon || '📝'}</div>
      <div class="a-info">
        <div class="a-title">${subj?.name || q.subject} Quiz</div>
        <div class="a-sub">${q.numQ} questions · Grade ${user.grade} · ${q.date}</div>
      </div>
      <div class="a-score ${color}">${q.pct}%</div>
    </div>`;
  }).join('');
}
