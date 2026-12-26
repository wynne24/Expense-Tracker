
import { Lock, SquarePen } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { NavLink } from 'react-router'
import { TransactionInput } from "./TransactionInput.jsx";
import { TransactionHistory } from "./TransactionHistory.jsx";
import { filterByTimeframe } from "../../utils/get.js";
import { load, save } from "../../utils/localStorage.js";
import { GoalCard } from '../goal/GoalCard.jsx'
import { Timeframe } from '../../components/Timeframe.jsx'
import "./TransactionPage.css";

export function TransactionPage({
  curAccountIndex,
  addTransaction,
  transactions,
  accounts,
  theme,
  goals,
  curGoalId,
  updateTran,
  deleteTran
}) {
  const [timeframe, setTimeframe] = useState(load("timeframe") || "day");
  const [isEditing, setIsEditing] = useState(false);
    
  useEffect(() => {
    save("timeframe", timeframe);
  }, [timeframe]);

  const acc = accounts[curAccountIndex];
  const goal = goals.find(g => g.affectedBy === acc.id && g.id === curGoalId || g.affectedBy === "all" && g.id === curGoalId);

  const displayTransactions = filterByTimeframe(timeframe, transactions);

  const inputRef = useRef(null);

  return (
    <>
      <title>Transactions</title>

      <main className="transaction-page">
        {accounts.length > 0 || (
          <div className="page-lock">
            <Lock />
            <p>Get an <NavLink to="/accounts" className="guide">Account / Wallet</NavLink> to unlock!</p>
          </div>
        )}
        <div className="page-header">
          <div className="page-title">
            <h1>Transactions</h1>
            <p>Log new activity with editable history of money in and out. 💸</p>
          </div>

          <div className="btns-container">
            <button 
              className="add-plus" 
              style={{background: isEditing ? "none" : "var(--gradient-normal)"}}
              onClick={() => setIsEditing(isEditing ? false : true)}>
              <SquarePen />
            </button>
            <Timeframe timeframe={timeframe} setTimeframe={setTimeframe}/>
          </div>
        </div>

        <div className="trans-container">
          <TransactionInput addTransaction={addTransaction} dialogRef={inputRef}/>

          <div className="list-container trans-input-goal" style={{minWidth: "100px"}}>
            <NavLink to="/goals" style={{textDecoration: 'none'}}>
              {goal ? <GoalCard goal={goal} style={{margin: "0"}}/> : <div className="no-account">No goal yet...🥲</div>}
            </NavLink>
          </div>
        </div>

        <TransactionHistory
          isEditing={isEditing}
          addTransaction={addTransaction}
          transactions={displayTransactions}
          acc={acc}
          theme={theme}
          updateTran={updateTran}
          deleteTran={deleteTran}
        />
      </main>
    </>
  );
}
