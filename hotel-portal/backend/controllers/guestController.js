const { pool } = require("../config/db");

/* =========================
   GET ALL GUESTS
   Derives the guests list from the checkins table in MySQL.
========================= */
exports.getAllGuests = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, guest_name, phone, email FROM checkins ORDER BY id ASC"
    );

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};