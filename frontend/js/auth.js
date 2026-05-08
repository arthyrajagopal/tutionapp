// =============================================
// ScholaPro – Auth (Login / Register)
// =============================================

// If already logged in, go to dashboard
if (Session.getUser()) {
  window.location.href = 'pages/dashboard.html';
}

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const grade    = document.getElementById('grade').value;
  const errEl    = document.getElementById('login-error');
  const btn      = document.getElementById('login-btn');

  errEl.style.display = 'none';

  if (!username || !password || !grade) {
    errEl.textContent = 'Please fill in all fields.';
    errEl.style.display = 'block';
    return;
  }

  btn.textContent = 'Signing in…';
  btn.disabled = true;

  try {
    // Try backend first, fall back to local session
    let user;
    try {
      const res = await API.login(username, password, grade);
      localStorage.setItem('scholapro_token', res.token);
      user = res.user;
    } catch (apiErr) {
      // Backend not ready — use local session (demo mode)
      console.warn('Backend not available, using demo mode:', apiErr.message);
      user = { name: username, grade: grade, id: Date.now() };
    }

    Session.setUser(user);
    window.location.href = 'pages/dashboard.html';

  } catch (err) {
    errEl.textContent = err.message || 'Login failed. Please try again.';
    errEl.style.display = 'block';
    btn.textContent = 'Sign In →';
    btn.disabled = false;
  }
}
