const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

/* Test Route */
router.get("/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Auth Route Working Successfully"
    });
});

/* Register */
router.post("/register", registerUser);

/* Login */
router.post("/login", loginUser);

module.exports = router;
