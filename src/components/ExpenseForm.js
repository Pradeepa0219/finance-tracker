import { useState } from "react";

function ExpenseForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !amount) return;

    onAddTransaction({
      title,
      amount: Number(amount),
      type,
    });

    setTitle("");
    setAmount("");
    setType("expense");
  };

  return (
    <div className="add-card">
      <h3>Add Transaction</h3>

      <input
        placeholder="e.g., Grocery shopping"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="0.00"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className="type-buttons">
        <button
          className={`type-btn income ${type === "income" ? "active" : ""}`}
          onClick={() => setType("income")}
          type="button"
        >
          Income
        </button>

        <button
          className={`type-btn expense ${type === "expense" ? "active" : ""}`}
          onClick={() => setType("expense")}
          type="button"
        >
          Expense
        </button>
      </div>

      <button className="submit-btn" onClick={submitHandler}>
        + Add Transaction
      </button>
    </div>
  );
}

export default ExpenseForm;
