const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ------------------------
// РЕГИСТРАЦИЯ
// ------------------------
router.post("/register", async (req, res) => {
  const { email, password, role } = req.body;

  try {
    // проверяем, есть ли уже пользователь
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // хешируем пароль
    const hashedPassword = await bcrypt.hash(password, 10);

    // создаём пользователя
    const user = await User.create({
      email,
      password: hashedPassword,
      role: role || "user" // если роль не передана, ставим user
    });

    res.status(201).json({ message: "User created", user: { email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ------------------------
// ЛОГИН
// ------------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // проверяем пароль
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    // создаём JWT токен
    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: "1d" }
    );

    res.json({ token, user: { email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
