const mongoose = require("mongoose");

module.exports = mongoose.model(
  "LoginLog",
  new mongoose.Schema({
    email: String,
    ip: String,
    device: String,
    status: String,
    time: { type: Date, default: Date.now }
  })
);