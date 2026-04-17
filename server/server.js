const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const cors = require("cors");

const User = require("./models/User");
const LoginLog = require("./models/LoginLog");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/olympus");

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 12);
  await User.create({ email, passwordHash: hash });
  res.sendStatus(201);
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  const match = user && await bcrypt.compare(password, user.passwordHash);

  await LoginLog.create({
    email,
    ip: req.ip,
    device: req.headers["user-agent"],
    status: match ? "SUCCESS" : "FAILED"
  });

  if (!match) return res.status(401).json({ error: "Invalid credentials" });
  res.json({ success: true });
});

app.get("/admin/logs", async (req, res) => {
  const logs = await LoginLog.find().sort({ time: -1 });
  res.json(logs);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});