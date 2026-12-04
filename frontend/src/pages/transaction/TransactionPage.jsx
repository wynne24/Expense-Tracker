
import { Lock } from "lucide-react";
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
  curGoalId
}) {
  const [timeframe, setTimeframe] = useState(load("timeframe") || "day");
    
  useEffect(() => {
    save("timeframe", timeframe);
  }, [timeframe]);

  const acc = accounts[curAccountIndex];
  const goal = goals.find(g => g.affectedBy === acc.id && g.id === curGoalId);

  const displayTransactions = filterByTimeframe(timeframe, transactions);

  const inputRef = useRef(null);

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

          <Timeframe timeframe={timeframe} setTimeframe={setTimeframe}/>
        </div>

        <div className="trans-container">
          <TransactionInput addTransaction={addTransaction} dialogRef={inputRef}/>

          <div className="list-container trans-input-goal">
            <NavLink to="/goals" style={{textDecoration: 'none'}}>
              {goal ? <GoalCard goal={goal} style={{margin: "0"}}/> : <div className="no-account">No goal yet...🥲</div>}
            </NavLink>
          </div>
        </div>

        <TransactionHistory
          transactions={displayTransactions}
          acc={acc}
          theme={theme}
        />
      </main>
    </>
  );
}
