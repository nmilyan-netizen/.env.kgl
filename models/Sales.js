const mongoose = require("mongoose");

const salesSchema = new mongoose.Schema({
  saleType: { type: String, enum: ["Cash", "Credit"], required: true },
  produceName: String,
  produceType: String,
  tonnage: Number,
  amountPaid: Number,
  amountDue: Number,
  buyerName: String,
  nin: String,
  location: String,
  contacts: String,
  salesAgentName: String,
  date: String,
  time: String,
  dueDate: String,
  dispatchDate: String
});

module.exports = mongoose.model("Sales", salesSchema);
