import { total } from "../../utils/format.js";
import { getCur, getTxSum } from "../../utils/get.js";
import { TransactionList } from "../../components/TransactionList";
import { TransactionChart } from "./TransactionChart.jsx";
import { useState } from "react";
import "./TransactionHistory.css";

export function TransactionHistory({ transactions, accounts, theme }) {
  const [newTrans, setNewTrans] = useState(transactions);

  const filterLists = (val) => {
    switch (val) {
      case "most-recent":
        return [...transactions].sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
      case "oldest":
        return [...transactions].sort(
          (a, b) => new Date(b.date) - new Date(a.date),
        );
      case "most-spent":
        return transactions
          .filter((trans) => trans.type === "expense")
          .sort((a, b) => b.amount - a.amount);
      case "least-spent":
        return transactions
          .filter((trans) => trans.type === "expense")
          .sort((a, b) => a.amount - b.amount);
      case "most-income":
        return transactions
          .filter((trans) => trans.type === "income")
          .sort((a, b) => b.amount - a.amount);
      case "least-income":
        return transactions
          .filter((trans) => trans.type === "income")
          .sort((a, b) => a.amount - b.amount);
      default:
        return transactions;
    }
  };

  return (
    <div className="trans-history-container">
      <div className="list-container">
        <div className="trans-history">
          <div className="list-header">
            <div>
              <p className="name">Transactions History</p>
              <select
                className="filter"
                onChange={(e) => {
                  setNewTrans(filterLists((e.target.value)));
                }}
              >
                <option value="most-recent">Most Recent</option>
                <option value="oldest">Oldest</option>
                <option value="most-spent">Most Spent -</option>
                <option value="least-spent">Least Spent -</option>
                <option value="most-income">Most Gain +</option>
                <option value="least-income">Least Gain +</option>
              </select>
            </div>

            <p>
              {total(
                getCur(accounts).currency,
                getTxSum(newTrans),
              )}
            </p>
          </div>

          <TransactionList
            transactions={newTrans}
            accounts={accounts}
          />
        </div>
      </div>

      <TransactionChart
        transactions={transactions}
        accounts={accounts}
        theme={theme}
      />
    </div>
  );
}
