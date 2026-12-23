const Budget = require("../model/budget.model");
const Transaction = require("../model/transaction.model");

async function createBudget(req, res, next) {
    try {
        const { category, limit, month } = req.body;

        if (!category || !limit || !month) {
            return res.status(400).json({
                success: false,
                message: "Category, limit and month are required"
            });
        }

        const budget = await Budget.create({
            user: req.user.id,
            category,
            limit,
            month
        });

        res.status(201).json({
            success: true,
            message: "Budget created successfully",
            budget
        });
    } catch (error) {
        next(error);
    }
}

async function getBudgets(req, res, next) {
    try {
        const month = req.query.month || new Date().toISOString().slice(0, 7);
        const budgets = await Budget.find({ user: req.user.id, month }).sort({ category: 1 });

        const start = new Date(`${month}-01T00:00:00.000Z`);
        const end = new Date(start);
        end.setUTCMonth(end.getUTCMonth() + 1);

        const spending = await Transaction.aggregate([
            {
                $match: {
                    user: require("mongoose").Types.ObjectId.createFromHexString(req.user.id),
                    type: "expense",
                    date: { $gte: start, $lt: end }
                }
            },
            { $group: { _id: "$category", spent: { $sum: "$amount" } } }
        ]);

        const budgetList = budgets.map(budget => {
            const matched = spending.find(item => item._id === budget.category);
            const spent = matched ? matched.spent : 0;
            return {
                ...budget.toObject(),
                spent,
                remaining: budget.limit - spent,
                percentage: Math.min((spent / budget.limit) * 100, 100)
            };
        });

        res.status(200).json({
            success: true,
            count: budgetList.length,
            budgets: budgetList
        });
    } catch (error) {
        next(error);
    }
}

async function updateBudget(req, res, next) {
    try {
        const allowedFields = ["category", "limit", "month"];
        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        const budget = await Budget.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!budget) {
            return res.status(404).json({
                success: false,
                message: "Budget not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Budget updated successfully",
            budget
        });
    } catch (error) {
        next(error);
    }
}

async function deleteBudget(req, res, next) {
    try {
        const budget = await Budget.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!budget) {
            return res.status(404).json({
                success: false,
                message: "Budget not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Budget deleted successfully"
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { createBudget, getBudgets, updateBudget, deleteBudget };
