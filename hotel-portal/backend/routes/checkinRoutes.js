const express = require("express");
const router = express.Router();

const {
  createCheckin,
  getAllCheckins,
  getCheckinById,
  checkoutCheckin,
  deleteCheckin,
} = require("../controllers/checkinController");

/* =========================
   CREATE BOOKING
========================= */
router.post("/", createCheckin);

/* =========================
   GET ALL BOOKINGS
========================= */
router.get("/", getAllCheckins);

/* =========================
   GET SINGLE BOOKING
========================= */
router.get("/:id", getCheckinById);

/* =========================
   CHECKOUT — UPDATE STATUS
========================= */
router.patch("/:id/checkout", checkoutCheckin);

/* =========================
   DELETE BOOKING
========================= */
router.delete("/:id", deleteCheckin);

module.exports = router;