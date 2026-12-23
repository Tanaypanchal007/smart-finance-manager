# Smart Finance Manager — Moneta

A full-stack personal finance management application built using the MERN stack. Moneta helps users manage income and expenses, monitor spending patterns, and set monthly category-wise budgets through a responsive dark SaaS dashboard.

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
├── .gitignore
└── README.md
```

## Requirements

- Node.js 20 LTS or newer
- npm
- MongoDB local instance or MongoDB Atlas

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Tanaypanchal007/smart-finance-manager.git
cd smart-finance-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Example configuration:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Add your own MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

```text
http://localhost:5173
```

Optional frontend API configuration:

Create `frontend/.env` if required by the application:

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
- Login and registration endpoints have request rate limiting.
- Transaction search treats user input as literal text rather than executable regular-expression syntax.
- Environment variables are used for sensitive configuration.
- `.env` files must not be committed to the repository.

## AI Development Experience — Code0

Code0 was used as an AI development assistant during the development and security review of Smart Finance Manager.

It helped investigate potential security issues, identify relevant backend files, propose minimal fixes, and guide implementation and verification.

The developer reviewed the proposed changes and used manual API checks to verify the implemented protections.

### Specific Code0 Tasks

1. **Authentication Rate Limiting:** Used Code0 to investigate and implement request rate limiting for login and registration endpoints to reduce repeated authentication attempts.

2. **Transaction Search Protection:** Used Code0 to identify the risk of treating user search input as regular-expression syntax and implement literal-text search handling.

3. **Backend Security Review:** Used Code0 to investigate reported high-priority findings and identify the responsible backend files and potential impact.

4. **Implementation Planning:** Used Code0 to create a focused implementation plan with minimal changes and manual verification steps.

### Verification and Learning

- Verified that repeated login requests return HTTP `429 Too Many Requests` after the configured limit.
- Verified that repeated registration requests return HTTP `429 Too Many Requests` after the configured limit.
- Started the backend on an alternate port (`3001`) because the default port was already occupied.
- Confirmed that the backend health endpoint returned HTTP `200`.
- Reviewed the transaction search implementation and its changes. Manual literal-search API checks were not completed during this review.

Code0 helped accelerate code investigation and implementation, but the developer reviewed the changes and performed the available manual checks.

## Author

**Tanay Panchal**