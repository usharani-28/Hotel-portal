const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database initialization
const { pool, initDB } = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const checkinRoutes = require("./routes/checkinRoutes");
const guestRoutes = require("./routes/guestRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

/* =========================
   MIDDLEWARE
 ========================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   HOME ROUTE
 ========================= */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hotel Portal Backend Running (MySQL Database Connected)",
    storage: "MySQL Connection Pool",
  });
});

/* =========================
   AUTH ROUTES
 ========================= */
app.use("/api/auth", authRoutes);

/* =========================
   CHECK-IN ROUTES
 ========================= */
app.use("/api/checkins", checkinRoutes);

/* =========================
   GUEST ROUTES
 ========================= */
app.use("/api/guests", guestRoutes);

/* =========================
   USER / DASHBOARD ROUTES
 ========================= */
app.use("/api/users", userRoutes);

/* =========================
   STORE SNAPSHOT (debug)
   GET /api/store — view current MySQL state
 ========================= */
app.get("/api/store", async (req, res) => {
  try {
    const [users] = await pool.query("SELECT id, name, email, role FROM users");
    const [checkins] = await pool.query("SELECT * FROM checkins");
    res.status(200).json({
      success: true,
      users,
      checkins,
      counts: {
        users: users.length,
        checkins: checkins.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/* =========================
   404 ROUTE
 ========================= */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/* =========================
   START SERVER
 ========================= */
const PORT = process.env.PORT || 5000;

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`📦 Storage: MySQL Database`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to start server due to database error:", err);
    process.exit(1);
  });