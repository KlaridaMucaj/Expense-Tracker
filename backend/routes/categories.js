import express from "express";
import Category from "../models/Category.js";

const router = express.Router();

// GET all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    if (!categories.length) return res.status(200).json({ ok: false, error: "No categories found" });
    return res.status(200).json({ ok: true, data: categories });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

// POST create category
router.post("/", async (req, res) => {
  console.log("this is the req", req);

  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ ok: false, error: "Name is required" });

    const category = new Category({ name });
    await category.save();
    return res.status(201).json({ ok: true, data: category });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
