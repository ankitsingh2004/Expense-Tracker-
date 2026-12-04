import React from "react";

const categoryEmojis = {
  Salary: "💰",
  Groceries: "🛒",
  Dining: "🍽",
  Transport: "🚗",
  Entertainment: "🎭",
  Others: "📝",
};

function RecentTransactions({ transactions = [] }) {
  return (
    <ul>
      {transactions
        .slice(-8)
        .reverse()
        .map((tx, index) => (
          <li
            key={tx.id ?? index}
            className="transaction-item"
            style={{ animationDelay: `${index * 0.06}s` }}
          >
            <span className="transaction-category">
              {categoryEmojis[tx.category] || "📝"} {tx.category}
            </span>
            <span
              className={`transaction-amount ${
                tx.type === "Income" ? "income" : "expense"
              }`}
            >
              {tx.type === "Income" ? "+" : "-"}₹
              {Number(tx.amount).toLocaleString("en-IN")}
            </span>
          </li>
        ))}
    </ul>
  );
}

export default RecentTransactions;
