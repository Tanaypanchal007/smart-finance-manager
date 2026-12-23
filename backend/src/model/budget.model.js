const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        trim: true
    },
    limit: {
        type: Number,
        required: [true, "Budget limit is required"],
        min: [0.01, "Budget limit must be greater than zero"]
    },
    month: {
        type: String,
        required: true,
        match: [/^\d{4}-\d{2}$/, "Month must use YYYY-MM format"]
    }
}, { timestamps: true });

budgetSchema.index({ user: 1, category: 1, month: 1 }, { unique: true });

module.exports = mongoose.model("Budget", budgetSchema);
