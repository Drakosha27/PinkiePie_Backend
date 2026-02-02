const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { protect } = require("../middleware/authMiddleware");

// POST создаём заказ (user)
router.post("/", protect, async (req, res) => {
  const { products, totalPrice } = req.body;
  const order = await Order.create({ user: req.user._id, products, totalPrice });
  res.status(201).json(order);
});

// GET свои заказы (user)
router.get("/", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("products");
  res.json(orders);
});
