// =============================================
// ScholaPro – API Helper
// All communication with Laravel backend
// =============================================

const API = {

  // Get auth token from storage
  getToken() {
    return localStorage.getItem('scholapro_token');
  },

  // Build headers
  headers(extra = {}) {
    const h = { 'Content-Type': 'application/json', ...extra };
    const token = this.getToken();
    if (token) h['Authorization'] = 'Bearer ' + token;
    return h;
  },

  // Generic request
  async request(method, path, body = null) {
    const url = CONFIG.API_BASE + path;
    const options = { method, headers: this.headers() };
    if (body) options.body = JSON.stringify(body);
    try {
      const res = await fetch(url, options);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Request failed');
      return data;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  },

  // Auth endpoints
  async login(username, password, grade) {
    return this.request('POST', '/login', { username, password, grade });
  },

  async register(username, password, grade) {
    return this.request('POST', '/register', { username, password, grade });
  },

  async logout() {
    return this.request('POST', '/logout');
  },

  async getProfile() {
    return this.request('GET', '/profile');
  },

  // Quiz endpoints
  async generateQuiz(subject, grade, numQuestions, difficulty) {
    return this.request('POST', '/quiz/generate', {
      subject, grade, num_questions: numQuestions, difficulty
    });
  },

  async saveQuizResult(subjectId, score, total, timeTaken, answers) {
    return this.request('POST', '/quiz/result', {
      subject_id: subjectId,
      score,
      total,
      time_taken: timeTaken,
      answers,
    });
  },

  async getQuizHistory() {
    return this.request('GET', '/quiz/history');
  },

  // Study materials
  async getStudyMaterials(subjectId, grade) {
    return this.request('GET', `/materials?subject=${subjectId}&grade=${grade}`);
  },

  // -----------------------------------------------
  // Direct Anthropic fallback (if no backend ready)
  // -----------------------------------------------
  async generateQuizDirect(subject, grade, numQuestions, difficulty) {
    const subjectName = SUBJECTS.find(s => s.id === subject)?.name || subject;
    const prompt = `Generate exactly ${numQuestions} multiple choice quiz questions for a Grade ${grade} student on: ${subjectName}. Difficulty: ${difficulty}.
Return ONLY a JSON array. No markdown, no explanation, no code blocks.
Each object must have:
- "question": string
- "options": array of exactly 4 strings
- "answer": number 0-3 (index of correct option)
- "explanation": string (1-2 sentences explaining the correct answer)`;

    const res = await fetch(CONFIG.ANTHROPIC_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: CONFIG.ANTHROPIC_MODEL,
        max_tokens: 2500,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await res.json();
    let text = data.content.map(c => c.text || '').join('');
    text = text.replace(/```json|```/g, '').trim();
    const start = text.indexOf('[');
    const end = text.lastIndexOf(']');
    if (start !== -1 && end !== -1) text = text.slice(start, end + 1);
    return JSON.parse(text);
  },
};


// =============================================
// Session Helper
// =============================================
const Session = {
  get(key) {
    try { return JSON.parse(localStorage.getItem('sp_' + key)); } catch { return null; }
  },
  set(key, val) {
    localStorage.setItem('sp_' + key, JSON.stringify(val));
  },
  remove(key) {
    localStorage.removeItem('sp_' + key);
  },
  clear() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('sp_') || k === 'scholapro_token');
    keys.forEach(k => localStorage.removeItem(k));
  },
  getUser() { return this.get('user'); },
  setUser(u) { this.set('user', u); },
};


// =============================================
// Auth Guard — redirect to login if not logged in
// =============================================
function requireAuth() {
  const user = Session.getUser();
  if (!user) {
    window.location.href = '/index.html';
    return null;
  }
  return user;
}

function logout() {
  Session.clear();
  window.location.href = '/index.html';
}
