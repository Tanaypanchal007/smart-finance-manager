const express = require("express");
const cors = require("cors");

const authRouter = require("./router/auth.routes");
const transactionRouter = require("./router/transaction.routes");
const budgetRouter = require("./router/budget.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Finance Manager API is running!"
    });
});

app.use("/api/auth", authRouter);
app.use("/api/transactions", transactionRouter);
app.use("/api/budgets", budgetRouter);
app.use(errorMiddleware);

module.exports = app;
