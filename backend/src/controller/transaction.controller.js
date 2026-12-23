const Transaction = require("../model/transaction.model");

async function createTransaction(req, res, next) {
    try {
        const { title, amount, type, category, date, note } = req.body;

        if (!title || !amount || !type || !category) {
            return res.status(400).json({
                success: false,
                message: "Title, amount, type and category are required"
            });
        }

        const transaction = await Transaction.create({
            user: req.user.id,
            title,
            amount,
            type,
            category,
            date: date || new Date(),
            note
        });

        res.status(201).json({
            success: true,
            message: "Transaction created successfully",
            transaction
        });
    } catch (error) {
        next(error);
    }
}

async function getTransactions(req, res, next) {
    try {
        const { type, category, search, startDate, endDate, page = 1, limit = 10 } = req.query;
        const filter = { user: req.user.id };

        if (type) filter.type = type;
        if (category) filter.category = category;
        if (search !== undefined) {
            if (typeof search !== "string" || search.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Search must be a string of at most 100 characters"
                });
            }

            if (search) {
                const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                filter.title = { $regex: escapedSearch, $options: "i" };
            }
        }

        if (startDate || endDate) {
            filter.date = {};
            if (startDate) filter.date.$gte = new Date(startDate);
            if (endDate) filter.date.$lte = new Date(endDate);
        }

        const safePage = Math.max(Number(page) || 1, 1);
        const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 100);

        const [transactions, total] = await Promise.all([
            Transaction.find(filter)
                .sort({ date: -1, createdAt: -1 })
                .skip((safePage - 1) * safeLimit)
                .limit(safeLimit),
            Transaction.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            count: transactions.length,
            total,
            page: safePage,
            pages: Math.ceil(total / safeLimit),
            transactions
        });
    } catch (error) {
        next(error);
    }
}

async function getTransactionById(req, res, next) {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({ success: true, transaction });
    } catch (error) {
        next(error);
    }
}

async function updateTransaction(req, res, next) {
    try {
        const allowedFields = ["title", "amount", "type", "category", "date", "note"];
        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one field to update"
            });
        }

        const transaction = await Transaction.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction updated successfully",
            transaction
        });
    } catch (error) {
        next(error);
    }
}

async function deleteTransaction(req, res, next) {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction deleted successfully"
        });
    } catch (error) {
        next(error);
    }
}

async function getSummary(req, res, next) {
    try {
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        const match = {
            user: require("mongoose").Types.ObjectId.createFromHexString(req.user.id),
            date: { $gte: monthStart, $lt: nextMonth }
        };

        const summary = await Transaction.aggregate([
            { $match: match },
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            }
        ]);

        const income = summary.find(item => item._id === "income") || { total: 0, count: 0 };
        const expense = summary.find(item => item._id === "expense") || { total: 0, count: 0 };

        const categories = await Transaction.aggregate([
            { $match: { ...match, type: "expense" } },
            { $group: { _id: "$category", total: { $sum: "$amount" } } },
            { $sort: { total: -1 } }
        ]);

        const recentTransactions = await Transaction.find({ user: req.user.id })
            .sort({ date: -1, createdAt: -1 })
            .limit(5);

        res.status(200).json({
            success: true,
            summary: {
                income: income.total,
                expense: expense.total,
                balance: income.total - expense.total,
                incomeCount: income.count,
                expenseCount: expense.count,
                categories,
                recentTransactions
            }
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createTransaction,
    getTransactions,
    getTransactionById,
    updateTransaction,
    deleteTransaction,
    getSummary
};
