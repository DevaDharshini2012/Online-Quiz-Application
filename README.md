# ⚡ QuizMaster – Online Quiz Application

A full-stack, real-time quiz platform built with **React**, **Node.js**, **Express**, **MongoDB**, and **JWT authentication**.

---

## 🗂️ Project Structure

```
quiz-app/
├── backend/              # Node.js + Express API
│   ├── models/           # Mongoose models (User, Category, Question, Result)
│   ├── routes/           # API routes (auth, quiz, results, categories)
│   ├── middleware/        # JWT auth middleware
│   ├── server.js         # Main Express server
│   ├── seed.js           # Database seeder (sample questions)
│   └── .env.example      # Environment variables template
│
├── frontend/             # React application
│   ├── public/
│   └── src/
│       ├── components/   # Reusable components (Navbar)
│       ├── context/      # React Context (Auth)
│       ├── pages/        # Pages (Home, Login, Register, Dashboard, Quiz, Results, Profile, Leaderboard)
│       └── utils/        # Axios API helper
│
└── README.md
```

---

## 🚀 How to Run (Step-by-Step)

### Prerequisites

Make sure you have these installed:
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** (local) → https://www.mongodb.com/try/download/community
  - OR use MongoDB Atlas (free cloud) → https://www.mongodb.com/atlas

---

### Step 1 – Clone / Extract the Project

```bash
unzip quiz-app.zip
cd quiz-app
```

---

### Step 2 – Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/quizapp
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

> **Using MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<password>@cluster.mongodb.net/quizapp`

---

### Step 3 – Seed the Database (Sample Data)

```bash
# From the backend directory
node seed.js
```

This creates:
- ✅ 6 categories (JavaScript, React, Node.js, Science, History, General Knowledge)
- ✅ 30+ questions with explanations
- ✅ Admin user: `admin@quizapp.com` / `admin123`

---

### Step 4 – Start the Backend Server

```bash
# From the backend directory
npm run dev    # Development (auto-restart with nodemon)
# OR
npm start      # Production
```

Backend runs at: **http://localhost:5000**

Test it: http://localhost:5000/api/health

---

### Step 5 – Set Up the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
```

Optionally create a `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### Step 6 – Start the Frontend

```bash
# From the frontend directory
npm start
```

Frontend runs at: **http://localhost:3000**

---

## ✅ You're Live!

Open your browser at **http://localhost:3000**

| Account         | Email                  | Password   |
|-----------------|------------------------|------------|
| Admin (seeded)  | admin@quizapp.com      | admin123   |
| Create your own | Register page          | Any        |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description         | Auth |
|--------|----------------------|---------------------|------|
| POST   | /api/auth/register   | Register new user   | No   |
| POST   | /api/auth/login      | Login               | No   |
| GET    | /api/auth/me         | Get current user    | Yes  |
| GET    | /api/auth/profile    | Get profile + stats | Yes  |

### Categories
| Method | Endpoint            | Description           | Auth  |
|--------|---------------------|-----------------------|-------|
| GET    | /api/categories     | Get all categories    | No    |
| POST   | /api/categories     | Create category       | Admin |

### Quiz
| Method | Endpoint                    | Description           | Auth |
|--------|-----------------------------|-----------------------|------|
| GET    | /api/quiz/start/:categoryId | Get quiz questions    | Yes  |
| POST   | /api/quiz/submit            | Submit answers        | Yes  |
| GET    | /api/quiz/leaderboard       | Get top 10 users      | No   |
| POST   | /api/quiz/question          | Add a question        | Admin|

### Results
| Method | Endpoint              | Description           | Auth |
|--------|-----------------------|-----------------------|------|
| GET    | /api/results/my       | Get my results        | Yes  |
| GET    | /api/results/stats/summary | Get stats summary | Yes  |
| GET    | /api/results/:id      | Get single result     | Yes  |

---

## ✨ Features

- 🔐 **JWT Authentication** – Register/Login with secure token-based auth
- 🗂️ **Category-based Quizzes** – JavaScript, React, Node.js, Science, History, and more
- ⏱️ **Real-time Timer** – 30-second countdown per question with auto-advance
- 🎯 **Instant Results** – Score, percentage, correct/incorrect breakdown
- 📋 **Answer Review** – See correct answers and explanations after quiz
- 🏆 **Leaderboard** – Global ranking with podium display
- 👤 **User Profile** – Stats, history, average score
- 🌐 **Difficulty Levels** – Easy, Medium, Hard filters

---

## 🛠️ Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | React 18, React Router v6 |
| Backend   | Node.js, Express.js   |
| Database  | MongoDB, Mongoose     |
| Auth      | JWT, bcryptjs         |
| HTTP      | Axios                 |
| Styling   | Custom CSS, Google Fonts |

---

## 📦 Adding More Questions

Use the admin API endpoint or edit `backend/seed.js` and re-run `node seed.js`.

Or POST to `/api/quiz/question` with admin credentials:

```json
{
  "question": "What is 2 + 2?",
  "options": ["2", "3", "4", "5"],
  "correctAnswer": 2,
  "category": "<category_id>",
  "difficulty": "easy",
  "explanation": "Simple arithmetic."
}
```

---

## 🐛 Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB is running: `sudo systemctl start mongod` (Linux) or MongoDB Compass (Windows/Mac)

**Port already in use?**
- Change `PORT` in backend `.env` and update `REACT_APP_API_URL` in frontend

**CORS errors?**
- Make sure `CLIENT_URL=http://localhost:3000` is set in backend `.env`
