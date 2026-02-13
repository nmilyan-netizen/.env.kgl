const express = require("express");
const Procurement = require("../models/Procurement");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", protect, authorize("Manager"), async (req, res) => {
  const procurement = await Procurement.create(req.body);
  res.status(201).json(procurement);
});

module.exports = router;
