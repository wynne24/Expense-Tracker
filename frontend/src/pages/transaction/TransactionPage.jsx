import { numberInput } from "../../utils/strict.js";
import {
  Plus,
  BanknoteArrowDown,
  BanknoteArrowUp,
  Lock,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { NavLink } from 'react-router'
import { expenseCategories, incomeCategories } from "../../data/category.js";
import { TransactionHistory } from "./TransactionHistory.jsx";
import { filterByTimeframe } from "../../utils/get.js";
import { load, save } from "../../utils/localStorage.js";
import { GoalCard } from '../goal/GoalCard.jsx'
import "./TransactionPage.css";

export function TransactionPage({
  curAccountIndex,
  addTransaction,
  transactions,
  accounts,
  theme,
  goals,
  curGoalId
}) {
  const [typeToggle, setTypeToggle] = useState(true),
    [timeframe, setTimeframe] = useState(load("timeframe") || "day"),
    [transaction, setTransaction] = useState({
      type: "expense",
      amount: "",
      note: "",
      category: "food-&-drink",
    });

  useEffect(() => {
    save("timeframe", timeframe);
  }, [timeframe]);

  const goal = goals.find(g => g.id === curGoalId);

  const displayTransactions = filterByTimeframe(timeframe, transactions);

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

  return (
    <>
      <title>Transactions</title>

      <main>
        {accounts.length > 0 || (
          <div className="page-lock">
            <Lock />
            Get an account to unlock!
          </div>
        )}
        <div className="page-header">
          <div className="page-title">
            <h1>Transactions</h1>
            <p>Let's sprikle some richeness. ✨</p>
          </div>

          <select
            className="timeframes"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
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
                      amount: Math.abs(parseFloat(e.target.value)),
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

          <div className="list-container trans-input-goal">
            <NavLink to="/goals" style={{textDecoration: 'none'}}>
              {goal ? <GoalCard goal={goal} style={{margin: "0"}}/> : <div className="no-account">Nothing here...🥲</div>}
            </NavLink>
          </div>
        </div>

        <TransactionHistory
          curAccountIndex={curAccountIndex}
          transactions={displayTransactions}
          accounts={accounts}
          theme={theme}
        />
      </main>
    </>
  );
}
