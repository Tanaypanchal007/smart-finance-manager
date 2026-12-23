# Smart Finance Manager — Moneta

A full-stack personal finance application built with the MERN stack. Moneta helps users track income and expenses, review spending patterns, and set monthly category budgets through a responsive dark dashboard.

## Features

- JWT-based registration, login, and protected API routes.
- Password hashing with bcrypt.
- User-specific income and expense transactions.
- Create, view, update, delete, search, and filter transactions.
- Paginated transaction API.
- Monthly dashboard summary with income, expenses, and balance.
- Category-wise spending breakdown.
- Monthly category budgets with spent, remaining, and percentage calculations.
- Responsive dark SaaS-style interface.

## Technology

**Frontend:** React, Vite, Tailwind CSS, PostCSS, Axios, Recharts, Lucide React.

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.

## Architecture

```text
Browser (React + Vite)
        |
        | Axios + Bearer JWT
        v
Express REST API
        |
        +-- Authentication middleware
        |
        +-- Controllers
        |      +-- Auth
        |      +-- Transactions
        |      +-- Budgets
        |
        +-- Mongoose models
               |
               v
           MongoDB
```

The backend follows a simple MVC-style structure: routes direct requests to controllers, controllers interact with Mongoose models, and middleware handles authentication and errors. Every transaction and budget query is scoped to the authenticated user.

## Project structure

```text
Smart_Finance_Manager/
├── backend/
│   ├── src/
│   │   ├── controller/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── model/
│   │   └── router/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── tailwind.config.js
│   └── postcss.config.js
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas database

## Installation and setup

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and update the values:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/smart_finance_manager
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Use a long, random JWT secret. Never commit `.env` to GitHub.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

Optional frontend API URL: create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:3000/api
```

## API endpoints

All transaction and budget endpoints require:

`Authorization: Bearer <token>`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current profile |
| GET | `/api/transactions/summary` | Current month summary |
| POST | `/api/transactions` | Create transaction |
| GET | `/api/transactions` | List transactions (search/filter/pagination) |
| GET | `/api/transactions/:id` | Get one transaction |
| PATCH | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| POST | `/api/budgets` | Create monthly budget |
| GET | `/api/budgets` | List budgets for a month |
| PATCH | `/api/budgets/:id` | Update budget |
| DELETE | `/api/budgets/:id` | Delete budget |
| GET | `/api/health` | API health check |

Transaction query parameters include `type`, `category`, `search`, `startDate`, `endDate`, `page`, and `limit`.

## Screenshots and demo

Add screenshots of the login screen, overview dashboard, transactions page, and budgets page here after running the application. A short screen recording can also be linked here.

## Security notes

- Passwords are hashed with bcrypt before storage.
- Protected API routes verify JWTs.
- Database queries for transactions and budgets are scoped to the authenticated user.
- Store secrets in local environment files and do not publish them.

## Author

Tanay Panchal
