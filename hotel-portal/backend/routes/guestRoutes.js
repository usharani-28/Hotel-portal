const express = require("express");
const router = express.Router();

const {
  getAllGuests
} = require("../controllers/guestController");

router.get("/", getAllGuests);

module.exports = router;