const { pool } = require("../config/db");

/* =========================
   CREATE CHECK-IN
   Inserts a new booking object into the checkins table.
========================= */
exports.createCheckin = async (req, res) => {
  try {
    const { guest_name, phone, email, room_no, checkin_date, checkout_date } =
      req.body;

    if (!guest_name || !phone || !email || !room_no || !checkin_date || !checkout_date) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const [result] = await pool.query(
      "INSERT INTO checkins (guest_name, phone, email, room_no, checkin_date, checkout_date, status) VALUES (?, ?, ?, ?, ?, ?, 'Checked-In')",
      [guest_name, phone, email, room_no, checkin_date, checkout_date]
    );

    res.status(201).json({
      success: true,
      message: "Booking Successful",
      bookingId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/* =========================
   GET ALL CHECK-INS
   Returns all check-ins from the database sorted by id.
========================= */
exports.getAllCheckins = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM checkins ORDER BY id ASC");

    res.status(200).json({
      success: true,
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/* =========================
   GET SINGLE CHECK-IN
   Finds check-in by id from the checkins table.
========================= */
exports.getCheckinById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [rows] = await pool.query("SELECT * FROM checkins WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking Not Found",
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/* =========================
   CHECKOUT — UPDATE STATUS
   Marks the booking as "Checked-Out" in MySQL.
========================= */
exports.checkoutCheckin = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [rows] = await pool.query("SELECT * FROM checkins WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking Not Found",
      });
    }

    const now = new Date().toISOString();
    await pool.query(
      "UPDATE checkins SET status = 'Checked-Out', checkedout_at = ? WHERE id = ?",
      [now, id]
    );

    const [updatedRows] = await pool.query("SELECT * FROM checkins WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Checked Out Successfully",
      data: updatedRows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/* =========================
   DELETE CHECK-IN
   Removes booking from the checkins table by id.
========================= */
exports.deleteCheckin = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [rows] = await pool.query("SELECT * FROM checkins WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking Not Found",
      });
    }

    await pool.query("DELETE FROM checkins WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Booking Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};