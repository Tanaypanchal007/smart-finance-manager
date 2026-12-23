const express = require("express");
const budgetController = require("../controller/budget.controller");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();

router.use(authMiddleware);
router.post("/", budgetController.createBudget);
router.get("/", budgetController.getBudgets);
router.patch("/:id", budgetController.updateBudget);
router.delete("/:id", budgetController.deleteBudget);
router.delete("/:id", budgetController.deleteBudget);

module.exports = router;
