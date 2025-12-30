function SummaryCards({ income, expense }) {
  const balance = income - expense;

  return (
    <>
      <div className="card balance-card">
        <p className="muted">Total Balance</p>
        <h1>₹{balance.toLocaleString()}</h1>
      </div>

      <div className="card small">
        <p className="muted">Income</p>
        <h2 className="green">₹{income.toLocaleString()}</h2>
      </div>

      <div className="card small">
        <p className="muted">Expenses</p>
        <h2 className="red">₹{expense.toLocaleString()}</h2>
      </div>
    </>
  );
}

export default SummaryCards;
