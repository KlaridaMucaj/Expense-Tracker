import React from "react";

export default function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) return <p>No expenses yet.</p>;

  return (
    <ul>
      {expenses.map((e) => (
        <li key={e._id}>
          {e.description || "No description"} - ${e.amount} (
          {e.categoryId?.name || "Unknown"})
           <button
                      onClick={() => onDelete(e._id)}
                      style={{
                        marginLeft: "8px",
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                      }}
                    >
                      ❌
            </button>
        </li>
      ))}
    </ul>
  );
}
