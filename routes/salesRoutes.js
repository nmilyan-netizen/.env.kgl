const express = require("express");
const Sales = require("../models/Sales");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/cash", protect, authorize("SalesAgent"), async (req, res) => {
  const sale = await Sales.create({ ...req.body, saleType: "Cash" });
  res.status(201).json(sale);
});

router.post("/credit", protect, authorize("SalesAgent"), async (req, res) => {
  const sale = await Sales.create({ ...req.body, saleType: "Credit" });
  res.status(201).json(sale);
});

module.exports = router;
