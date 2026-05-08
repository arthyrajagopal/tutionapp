# 🎓 ScholaPro – AI Tuition Application

A complete student tutoring platform with AI-generated quizzes, study materials, and progress tracking.

---

## 📁 Project Structure

```
scholapro/
├── frontend/               ← HTML + CSS + JS (no framework needed)
│   ├── index.html          ← Login page
│   ├── css/
│   │   └── style.css       ← Complete design system
│   ├── js/
│   │   ├── config.js       ← API config, subjects, fallback questions
│   │   ├── api.js          ← Backend API calls + session helpers
│   │   ├── auth.js         ← Login logic
│   │   ├── dashboard.js    ← Dashboard stats & activity
│   │   ├── study.js        ← Study materials browser
│   │   ├── quiz-setup.js   ← Quiz configuration
│   │   ├── quiz.js         ← Active quiz (timer, AI questions)
│   │   └── results.js      ← Results & answer review
│   └── pages/
│       ├── dashboard.html
│       ├── study.html
│       ├── quiz-setup.html
│       ├── quiz.html
│       └── results.html
│
└── backend/                ← Laravel 10+ API
    ├── routes/api.php
    ├── app/
    │   ├── Http/Controllers/
    │   │   ├── AuthController.php   ← Login, register, logout
    │   │   ├── QuizController.php   ← AI quiz generation + results
    │   │   └── MaterialController.php
    │   └── Models/
    │       ├── User.php
    │       └── QuizResult.php
    ├── database/migrations/
    │   ├── ..._create_users_table.php
    │   └── ..._create_quiz_results_table.php
    ├── config/services.php
    └── .env.example
```

---

## 🚀 Setup Guide

### Frontend (No server required for demo)

1. Open `frontend/index.html` in any browser OR serve with VS Code Live Server
2. The app works in **demo mode** without a backend (uses localStorage)
3. AI quiz generation calls Anthropic directly from the browser in demo mode

### Backend (Laravel)

```bash
# 1. Create a new Laravel project
composer create-project laravel/laravel scholapro-api

# 2. Copy backend files into the project
cp -r backend/* scholapro-api/

# 3. Install Sanctum (for API auth)
cd scholapro-api
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# 4. Configure environment
cp .env.example .env
# Edit .env — set DB credentials and ANTHROPIC_API_KEY
php artisan key:generate

# 5. Run migrations
php artisan migrate

# 6. Start the server
php artisan serve
# → API available at http://localhost:8000/api
```

### Connect Frontend to Backend

In `frontend/js/config.js`, update:
```js
API_BASE: 'http://localhost:8000/api',
```

---

## ✨ Features

| Feature | Description |
|---|---|
| **Login / Register** | Username + password + grade (8–12) |
| **Dashboard** | Stats, recent activity, quick actions |
| **📘 Study Materials** | Videos, PDFs, resources per subject |
| **⏱ Revision Quiz** | 10 / 20 / 60 minute timed quizzes |
| **AI Questions** | Claude generates grade-appropriate MCQs |
| **Difficulty Levels** | Easy / Medium / Hard |
| **Answer Review** | Full review with explanations after quiz |
| **Progress Tracking** | Score history saved locally & in DB |
| **Responsive Design** | Works on mobile and desktop |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/login` | Student login → returns token |
| POST | `/api/register` | New student registration |
| POST | `/api/logout` | Revoke token |
| GET | `/api/profile` | Current user + stats |
| POST | `/api/quiz/generate` | AI quiz generation |
| POST | `/api/quiz/result` | Save quiz result |
| GET | `/api/quiz/history` | Quiz history |
| GET | `/api/materials` | Study materials |

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Laravel 10, Laravel Sanctum
- **Database**: MySQL
- **AI**: Anthropic Claude (`claude-sonnet-4-20250514`)
- **Fonts**: Sora + DM Serif Display (Google Fonts)

---

## 🔑 Environment Variables

```env
ANTHROPIC_API_KEY=sk-ant-...   # Required for AI quiz generation
DB_DATABASE=scholapro
DB_USERNAME=root
DB_PASSWORD=yourpassword
```

---

## 📱 Pages Flow

```
Login → Dashboard → Study Materials
                 ↘ Quiz Setup → Quiz (timed) → Results → Dashboard
```
