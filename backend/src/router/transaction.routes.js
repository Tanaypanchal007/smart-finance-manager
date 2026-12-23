const express = require("express");
const transactionController = require("../controller/transaction.controller");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();

router.use(authMiddleware);
router.get("/summary", transactionController.getSummary);
router.post("/", transactionController.createTransaction);
router.get("/", transactionController.getTransactions);
router.get("/:id", transactionController.getTransactionById);
router.patch("/:id", transactionController.updateTransaction);
router.delete("/:id", transactionController.deleteTransaction);

module.exports = router;
