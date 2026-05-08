// =============================================
// ScholaPro – Study Materials
// =============================================

const user = requireAuth();
let currentSubject = 'math';
let currentFilter  = 'all';

// Build subject tabs
const tabsEl = document.getElementById('subject-tabs');
tabsEl.innerHTML = SUBJECTS.map((s, i) =>
  `<div class="stab ${i === 0 ? 'active' : ''}" onclick="switchSubject('${s.id}', this)">${s.icon} ${s.name}</div>`
).join('');

renderResources();

function switchSubject(id, el) {
  currentSubject = id;
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderResources();
}

function filterResources(type, el) {
  currentFilter = type;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderResources();
}

function renderResources() {
  const grid  = document.getElementById('resources-grid');
  let items   = STUDY_RESOURCES[currentSubject] || [];
  if (currentFilter !== 'all') items = items.filter(r => r.type === currentFilter);

  if (items.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1">No resources found for this filter.</div>';
    return;
  }

  grid.innerHTML = items.map(r => {
    const tc = r.type === 'video' ? 'rtype-video' : r.type === 'material' ? 'rtype-material' : 'rtype-resource';
    const tl = r.type === 'video' ? '▶ Video' : r.type === 'material' ? '📄 Material' : '📎 Resource';
    return `<div class="resource-card fade-in">
      <div class="rtype ${tc}">${tl}</div>
      <h4>${r.title}</h4>
      <p>${r.desc}</p>
      <div class="duration">🕐 ${r.duration}</div>
    </div>`;
  }).join('');
}
