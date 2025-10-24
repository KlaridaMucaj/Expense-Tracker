import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { sendBudgetAlert } from "./services/emailService.js";
import categoryRoutes from "./routes/categories.js";
import expenseRoutes from "./routes/expenses.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Budget alert state
let budgetAlertSent = false;

const checkBudget = async () => {
  const Expense = mongoose.model("Expense");
  const totalAgg = await Expense.aggregate([
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);
  const total = totalAgg[0]?.total || 0;
  const limit = Number(process.env.BUDGET_LIMIT || 1000);

  if (total > limit && !budgetAlertSent) {
    await sendBudgetAlert(total);
    budgetAlertSent = true;
  }
  if (total <= limit) budgetAlertSent = false;

  return total;
};

// Routes
app.use("/api/categories", categoryRoutes);
app.use("/api/expenses", async (req, res, next) => {
  await next();
  if (req.method === "POST") {
    try {
      const total = await checkBudget();
      console.log(`Current total expenses: $${total}`);
    } catch (err) {
      console.error("Error checking budget:", err);
    }
  }
}, expenseRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
