import { total } from "../../utils/format.js";
import { getTxSum } from "../../utils/get.js";
import { TransactionList } from "../../components/TransactionList";
import { TransactionChart } from "./TransactionChart.jsx";
import { useState } from "react";
import dayjs from "dayjs";
import "./TransactionHistory.css";

export function TransactionHistory({
  transactions,
  theme,
  acc,
  isEditing,
  updateTran,
  deleteTran,
}) {
  const [sortOrder, setSortOrder] = useState("most-recent");

  let newTrans = [...transactions];

  switch (sortOrder) {
    case "oldest":
      newTrans.sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf());
      break;
    case "most-spent":
      newTrans = newTrans
        .filter((trans) => trans.type === "expense")
        .sort((a, b) => b.amount - a.amount);
      break;
    case "least-spent":
      newTrans = newTrans
        .filter((trans) => trans.type === "expense")
        .sort((a, b) => a.amount - b.amount);
      break;
    case "most-income":
      newTrans = newTrans
        .filter((trans) => trans.type === "income")
        .sort((a, b) => b.amount - a.amount);
      break;
    case "least-income":
      newTrans = newTrans
        .filter((trans) => trans.type === "income")
        .sort((a, b) => a.amount - b.amount);
      break;
    default:
      newTrans.sort((a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf());
  }

  return (
    <div className="trans-history-container">
      <div className="list-container">
        <div className="trans-history">
          <div className="list-header">
            <div className="trans-his-box">
              <p className="name">Transactions History</p>
              <select
                className="filter"
                onChange={(e) => {
                  setSortOrder(e.target.value);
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

            <p>{total(acc?.currency || "", getTxSum(newTrans))}</p>
          </div>

          <TransactionList
            transactions={newTrans}
            acc={acc}
            isEditing={isEditing}
            updateTran={updateTran}
            deleteTran={deleteTran}
          />
        </div>
      </div>

      <div className="list-container trans-chart-list-container">
        <TransactionChart transactions={newTrans} theme={theme} acc={acc} />
      </div>
    </div>
  );
}
