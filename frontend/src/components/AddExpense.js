import React, { useState } from "react";

export default function AddExpense({ categories, onAdd }) {
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!categoryId) {
      setError("Please select a category");
      return;
    }

    if (!amount) {
      setError("Please enter an amount"); 
      return;
    }

    if (parseFloat(amount) <= 0) {
      setError("Amount must be a positive number");
      return;
    }

    onAdd({ categoryId, amount: parseFloat(amount), description });
    setAmount("");
    setDescription("");
    setError("");
  };

  return (
    <>
      {error && <p style={{ color: "red", marginBottom: "5px", textAlign: "center" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Expense</button>
      </form>
    </>
  );
}
