import express from "express";
import Expense from "../models/Expense.js";
import { sendBudgetAlert } from "../services/emailService.js";

const router = express.Router();
const BUDGET_LIMIT = process.env.BUDGET_LIMIT || 1000;

// GET all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().populate("categoryId"); 
    return res.status(200).json({ ok: true, data: expenses });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

// POST create expense
router.post("/", async (req, res) => {
  try {
    const { categoryId, amount, description } = req.body;
    console.log("requesti",req.body)
    if (!categoryId || !amount) return res.status(400).json({ ok: false, error: "categoryId and amount are required" });

    const expense = new Expense({ categoryId, amount, description });
    await expense.save();

    // ✅ check total expenses
    const allExpenses = await Expense.find();
    const total = allExpenses.reduce((sum, e) => sum + e.amount, 0);

    // ✅ send email if over budget
    if (total > BUDGET_LIMIT) {
      await sendBudgetAlert(total);
    }

    return res.status(201).json({ ok: true, data: expense });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

// DELETE expense
router.delete("/:id", async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ ok: false, error: "Expense not found" });
    return res.status(200).json({ ok: true, data: "Expense deleted successfully" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
