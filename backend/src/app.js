
const express = require("express");
const cors = require("cors");

const authRouter = require("./router/auth.routes");
const transactionRouter = require("./router/transaction.routes");
const budgetRouter = require("./router/budget.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

const corsOptions = {
    origin: [
        "https://smart-finance-manager-teal.vercel.app",
        "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Finance Manager API is running!"
    });
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/transactions", transactionRouter);
app.use("/api/budgets", budgetRouter);

// Error Middleware
app.use(errorMiddleware);

module.exports = app;
