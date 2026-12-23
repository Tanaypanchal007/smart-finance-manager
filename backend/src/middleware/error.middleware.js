function errorMiddleware(err, req, res, next) {
    console.error(err);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            error: err.message
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid resource ID"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "A record with these details already exists"
        });
    }

    if (err.name === "SyntaxError" && err.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
}

module.exports = errorMiddleware;
