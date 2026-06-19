/* =========================
   MYSQL DATABASE CONNECTION
   Replaces In-Memory JSON store.
========================= */

const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function initDB() {
  try {
    // 1. Create tables if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        role VARCHAR(50) DEFAULT 'user'
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS checkins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        guest_name VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(255) NOT NULL,
        room_no VARCHAR(50) NOT NULL,
        checkin_date VARCHAR(100) NOT NULL,
        checkout_date VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'Checked-In',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        checkedout_at VARCHAR(100) NULL DEFAULT NULL
      )
    `);

    console.log("✅ MySQL Database tables initialized/verified.");

    // 2. Seed default users if they do not exist (hash passwords dynamically)
    const [adminRows] = await pool.query("SELECT * FROM users WHERE email = 'admin@gmail.com'");
    if (adminRows.length === 0) {
      const adminHash = await bcrypt.hash("admin123", 10);
      await pool.query(
        "INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)",
        ["Admin", "admin@gmail.com", adminHash, "0000000000", "admin"]
      );
      console.log("👤 Seeded Admin user: admin@gmail.com / admin123");
    }

    const [userRows] = await pool.query("SELECT * FROM users WHERE email = 'usha@gmail.com'");
    if (userRows.length === 0) {
      const userHash = await bcrypt.hash("123456", 10);
      await pool.query(
        "INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)",
        ["Usha Rani", "usha@gmail.com", userHash, "9999999999", "user"]
      );
      console.log("👤 Seeded Guest user: usha@gmail.com / 123456");
    }
  } catch (err) {
    console.error("❌ Database initialization failed:", err);
    throw err;
  }
}

module.exports = {
  pool,
  initDB,
};