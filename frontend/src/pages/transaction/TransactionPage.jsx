import { numberInput } from "../../utils/strict.js";
import { Plus, BanknoteArrowDown, BanknoteArrowUp, Flame } from "lucide-react";
import { useState, useRef } from "react";
import { expenseCategories, incomeCategories } from "../../data/category.js";
import { TransactionHistory } from "./TransactionHistory.jsx";
import dayjs from "dayjs";
import "./TransactionPage.css";

export function TransactionPage({
  addTransaction,
  transactions,
  accounts,
  theme,
}) {
  const [typeToggle, setTypeToggle] = useState(true),
    [activeTimeframe, setActiveTimeframe] = useState(transactions),
    [transaction, setTransaction] = useState({
      type: "expense",
      amount: "",
      note: "",
      category: "food-&-drink",
    });

  const inputRef = useRef(null);

  const handleTypeChange = () => {
    const changed = !typeToggle;

    setTypeToggle(changed);
    setTransaction((cur) => ({
      ...cur,
      type: changed ? "expense" : "income",
      category: changed ? "food-&-drink" : "salary",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!transaction.amount) {
      inputRef.current.focus();
      return;
    }

    addTransaction(transaction);
    setTransaction((cur) => ({ ...cur, amount: "", note: "" }));
    inputRef.current.focus();
  };

  const filterByTimeframe = (val) => {
    const now = dayjs();

    return transactions.filter((trans) => {
      const listDate = dayjs(trans.date);

      switch (val) {
        case "day":
          return listDate.isSame(now, "day");
        case "week":
          return (
            listDate.isAfter(now.startOf("week")) ||
            listDate.isSame(now.startOf("week"))
          );
        case "month":
          return listDate.isSame(now, "month");
        case "year":
          return listDate.isSame(now, "year");
        case "all":
        default:
          return true;
      }
    });
  };

  return (
    <>
      <title>Transactions</title>

      <main>
        <div className="page-header">
          <div className="page-title">
            <h1>Transactions</h1>
            <p>Let's sprikle some richeness. ✨</p>
          </div>

          <select
            className="timeframes"
            onChange={(e) => setActiveTimeframe(filterByTimeframe((e.target.value)))}
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
            <option value="all">All</option>
          </select>
        </div>

        <div className="trans-container">
          <div className="trans-input-container">
            <form className="add-trans" onSubmit={handleSubmit}>
              {/* <p>What's up vallnila face!</p> */}
              <div className="input-container">
                <button
                  style={{
                    backgroundColor: typeToggle ? "#f75555" : "#72c060",
                  }}
                  className="trans-type"
                  onClick={handleTypeChange}
                  type="button"
                >
                  {typeToggle ? <BanknoteArrowDown /> : <BanknoteArrowUp />}
                </button>

                <select
                  id="category"
                  value={transaction.category}
                  onChange={(e) => {
                    setTransaction((cur) => ({
                      ...cur,
                      category: e.target.value,
                    }));
                  }}
                >
                  {typeToggle
                    ? expenseCategories.map((category) => {
                        return (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        );
                      })
                    : incomeCategories.map((category) => {
                        return (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        );
                      })}
                </select>
              </div>

              <div className="input-container">
                <input
                  ref={inputRef}
                  id="amount"
                  type="number"
                  placeholder="Amount"
                  value={transaction.amount}
                  onKeyDown={numberInput}
                  onChange={(e) => {
                    setTransaction((cur) => ({
                      ...cur,
                      amount: parseFloat(e.target.value),
                    }));
                  }}
                  autoComplete="off"
                />
                <input
                  id="note"
                  type="text"
                  placeholder="Note"
                  value={transaction.note}
                  onChange={(e) => {
                    setTransaction((cur) => ({
                      ...cur,
                      note: e.target.value,
                    }));
                  }}
                  autoComplete="off"
                />

                <button className="add-plus" type="submit">
                  <Plus />
                </button>
              </div>
            </form>
          </div>

          <div className="streak-container">
            <div className="streak">
              <div>
                <Flame />
                <p>5 Days Streak! Fire~! Oink!</p>
              </div>
            </div>
          </div>
        </div>

        <TransactionHistory
          transactions={activeTimeframe}
          accounts={accounts}
          theme={theme}
        />
      </main>
    </>
  );
}
