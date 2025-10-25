import React from "react";

export default function CategoryList({ categories, expenses, onDelete }) {
  const ONE_HOUR = 60 * 60 * 1000;
  const now = Date.now();

  return (
    <ul>
      {categories.map((cat) => {
        const catExpenses = expenses?.filter(
          (e) => e.categoryId?._id === cat._id
        ) || [];

        if (!catExpenses.length) {
          return (
            <li key={cat._id} style={{ marginBottom: 12 }}>
              <strong>{cat.name}</strong>
              <ul style={{ paddingLeft: 20 }}>
                <li style={{ color: "#888", fontStyle: "italic" }}>
                  No expenses yet
                </li>
              </ul>
            </li>
          );
        }

        // new expense within 1 h
        const recent = [...catExpenses]
          .reverse()
          .find((e) => now - new Date(e.createdAt).getTime() < ONE_HOUR);

        // old expenses
        const previous = catExpenses.filter((e) => e !== recent);
        const previousTotal = previous.reduce((sum, e) => sum + e.amount, 0);

        return (
          <li key={cat._id} style={{ marginBottom: 12 }}>
            <strong>{cat.name}</strong>
            <ul style={{ paddingLeft: 20, marginTop: 6 }}>
              {previous.length > 0 && (
                <li style={{ color: "black" }}>
                  Previous expenses: ${previousTotal}
                </li>
              )}

              {recent && (
                <li
                  style={{
                    color: "green",
                    fontWeight: "bold",
                    fontSize: "0.9rem",
                  }}
                >
                   New expense: ${recent.amount}
                </li>
              )}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
