const mongoose = require("mongoose");

module.exports = mongoose.model(
  "User",
  new mongoose.Schema({
    email: String,
    passwordHash: String,
    createdAt: { type: Date, default: Date.now }
  })
);