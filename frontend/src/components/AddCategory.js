import React, { useState } from "react";

export default function AddCategory({ onAdd }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name){
       setError("Category name is required");
       return;
     }

    onAdd(name);
    setName("");
    setError("");
  };

  return (
    <>
      {error && <p style={{ color: "red", marginBottom: "5px", textAlign: "center" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="New category"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Add Category</button>
      </form>
    </>
  );
}
