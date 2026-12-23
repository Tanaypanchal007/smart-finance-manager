# Smart Finance Manager — Moneta

A full-stack personal finance management application built using the MERN stack. Moneta helps users manage their income and expenses, monitor spending patterns, and set monthly category-wise budgets through a responsive dark SaaS dashboard.

## Features

- User registration and login with JWT authentication.
- Password hashing using bcrypt.
- Protected API routes.
- User-specific financial data.
- Create, view, update, and delete transactions.
- Search, filter, and paginate transactions.
- Monthly dashboard with income, expenses, and balance summaries.
- Category-wise expense breakdown.
- Monthly category budgets.
- Budget utilization, remaining balance, and percentage calculations.
- Responsive dark-themed dashboard.

## Technologies Used

**Frontend**
- React
- Vite
- Tailwind CSS
- PostCSS
- Axios
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Architecture

```text
Browser (React + Vite)
        |
        | Axios + Bearer JWT
        v
Express REST API
        |
        +-- Authentication Middleware
        |
        +-- Controllers
        |      +-- Authentication
        |      +-- Transactions
        |      +-- Budgets
        |
        +-- Mongoose Models
               |
               v
             MongoDB
```

The backend follows an MVC-style architecture. Routes handle incoming requests, controllers manage application logic, models interact with MongoDB, and middleware handles authentication and errors.

Financial records are associated with authenticated users.

## Project Structure

```text
Smart_Finance_Manager/
│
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
│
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
│   ├── postcss.config.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── transactions.png
│   └── budgets.png
│
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Tanaypanchal007/smart-finance-manager.git
cd Smart_Finance_Manager
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference:

```env
PORT=3000
MONGO_URI=URL_OF MONGODB
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:3000`

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

`http://localhost:5173`

Optional: Configure the frontend API URL in `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## API Endpoints

All transaction and budget endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current profile |
| GET | `/api/transactions/summary` | Monthly financial summary |
| POST | `/api/transactions` | Create transaction |
| GET | `/api/transactions` | List transactions |
| GET | `/api/transactions/:id` | Get transaction |
| PATCH | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| POST | `/api/budgets` | Create budget |
| GET | `/api/budgets` | List budgets |
| PATCH | `/api/budgets/:id` | Update budget |
| DELETE | `/api/budgets/:id` | Delete budget |
| GET | `/api/health` | API health check |

Transaction query parameters include `type`, `category`, `search`, `startDate`, `endDate`, `page`, and `limit`.

## Screenshots

### Login

![Login](screenshots/Login_Page.png)

### Dashboard

![Dashboard](screenshots/Dashboard_3.png)

### Transactions

![Transactions](screenshots/Transactions_Page.png)

### Budget Management

![Budgets](screenshots/Budget_Page.png)

## Security

- Passwords are hashed using bcrypt.
- JWT authentication protects private API routes.
- Transaction and budget queries are scoped to the authenticated user.
- Environment variables are used for sensitive configuration.
- `.env` files must not be committed to the repository.

## AI Development Experience — Code0

**Tool:** Code0

Describe your actual experience using Code0 during development. Include what you asked it to do, what it suggested, what you accepted or changed, and what you learned.

### Specific Code0 Tasks

1. [Add an actual task you completed using Code0.]
2. [Add an actual task you completed using Code0.]
3. [Add an actual task you completed using Code0.]
4. [Optional: Add another verified task.]
5. [Optional: Add another verified task.]

Include any limitations or errors you encountered and how you handled them.

## Author

**Tanay Panchal**