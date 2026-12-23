const express = require("express");
const { rateLimit } = require("express-rate-limit");
const authController = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const router = express.Router();

function createAuthRateLimiter(windowMs, limit, message) {
    return rateLimit({
        windowMs,
        limit,
        standardHeaders: true,
        legacyHeaders: false,
        handler: (req, res) => {
            res.status(429).json({
                success: false,
                message
            });
        }
    });
}

const registerRateLimiter = createAuthRateLimiter(
    60 * 60 * 1000,
    5,
    "Too many registration attempts. Please try again later."
);
const loginRateLimiter = createAuthRateLimiter(
    15 * 60 * 1000,
    10,
    "Too many login attempts. Please try again later."
);

router.post("/register", registerRateLimiter, authController.register);
router.post("/login", loginRateLimiter, authController.login);
router.get("/me", authMiddleware, authController.getProfile);

module.exports = router;
