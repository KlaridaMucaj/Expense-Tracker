import React, { useEffect, useState } from "react";
import {
  getCategories,
  getExpenses,
  addCategory,
  addExpense,
  deleteExpense,
} from "./services/api";
import AddCategory from "./components/AddCategory";
import AddExpense from "./components/AddExpense";
import CategoryList from "./components/CategoryList";
import ExpenseList from "./components/ExpenseList";
import './App.css';

function App() {
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [alert, setAlert] = useState(false);

  // Fetch data
  const fetchData = async () => {
    const catRes = await getCategories();
    const expRes = await getExpenses();

    if (catRes.data.ok) setCategories(catRes.data.data);
    if (expRes.data.ok) {
      setExpenses(expRes.data.data);
      const sum = expRes.data.data.reduce((s, e) => s + e.amount, 0);
      setTotal(sum);
      if (sum > 1000) setAlert(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddCategory = async (name) => {
  console.log("Adding category:", name);
  await addCategory({ name });
  fetchData();
};


  const handleAddExpense = async (expense) => {
    await addExpense(expense);
    fetchData();
  };

  const handleDeleteExpense = async (id) => {
    await deleteExpense(id);
    fetchData();
  };

  return (
 <div className="app-container">
  <h1>💸 Expense Tracker</h1>

  {alert && <div className="alert">⚠️ Budget exceeded!</div>}

  <AddCategory onAdd={handleAddCategory} />
  <CategoryList categories={categories}  expenses={expenses} />

  <AddExpense categories={categories} onAdd={handleAddExpense} />
  <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />

  <div className="total">Total Spending: ${total}</div>
</div>

  );
}

export default App;
