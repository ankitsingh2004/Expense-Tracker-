import React from "react";

const fmt = (n) => Number(n || 0).toLocaleString("en-IN");

function TransactionCards({ income, balance, expense }) {
  return (
    <div>
      <div className="balance-card">
        <p>Current Balance</p>
        <h1>₹{fmt(balance)}</h1>
      </div>
      <div className="summary-cards">
        <div className="income-card">
          <p>Total Income</p>
          <h3 className="income">₹{fmt(income)}</h3>
        </div>
        <div className="expense-card">
          <p>Total Expense</p>
          <h3 className="expense">₹{fmt(expense)}</h3>
        </div>
      </div>
    </div>
  );
}

export default TransactionCards;
