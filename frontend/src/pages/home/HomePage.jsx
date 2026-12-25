import { HomeTotal } from "./HomeTotal";
import { HomeLineChart } from "./HomeLineChart";
import { getTxSum, sum } from "../../utils/get";
import { HomeBarChart } from "./HomeBarChart";
import { HomeCompareChart } from "./HomeCompareChart";
import { HomeDetail } from "./HomeDetail";
import { Dropdown } from "../../components/Dropdown";
import { AccountForm } from "../account/AccountForm";
import { TransactionForm } from "../transaction/TransactionForm";
import { GoalForm } from "../goal/GoalForm";
import { useRef } from "react";
import { Lock } from 'lucide-react'
import "./HomePage.css";

export function HomePage({
  accounts,
  curAccountIndex,
  transactions,
  accTotals,
  theme,
  goals,
  addAccount,
  addTransaction,
  addGoal,
}) {
  const acc = accounts[curAccountIndex] || "";

  const totalNetworth = sum(accTotals.map((acc) => acc.curBalance));
  const totalInitialBalance = sum(accounts.map((acc) => acc.balance));
  const totalTrans = getTxSum(transactions);
  const totalIncome = getTxSum(
    [...transactions].filter((tran) => tran.type === "income"),
  );
  const totalOutcome = Math.abs(
    getTxSum([...transactions].filter((tran) => tran.type === "expense")),
  );

  const accRef = useRef(null);
  const tranRef = useRef(null);
  const goalRef = useRef(null);

  const addAccForm = () => {
    accRef.current.showModal();
  };
  const addTranForm = () => {
    tranRef.current.showModal();
  };
  const addGoalForm = () => {
    goalRef.current.showModal();
  };

  return (
    <>
      <title>Overview</title>

      <main className="overview">
        {accounts.length > 0 || (
          <div className="page-lock">
            <Lock />
            <p> You need an account to make some progress. 😉</p>
          </div>
        )}

        <div className="page-header">
          <div className="page-title">
            <h1>Overview</h1>
            <p>You're getting richer, great job! 😉</p>
          </div>

          <Dropdown
            addAccForm={addAccForm}
            addTranForm={addTranForm}
            addGoalForm={addGoalForm}
          />
        </div>

        <AccountForm dialogRef={accRef} addAccount={addAccount} />
        <TransactionForm dialogRef={tranRef} addTransaction={addTransaction} acc={acc} />
        <GoalForm dialogRef={goalRef} addGoal={addGoal} />

        <div className="home-container">
          <div className="home-grid-area">
            <HomeTotal
              acc={acc}
              transactions={transactions}
              totalTrans={totalTrans}
              totalIncome={totalIncome}
              totalOutcome={totalOutcome}
              totalNetworth={totalNetworth}
              totalInitialBalance={totalInitialBalance}
            />

            <HomeLineChart
              acc={acc}
              transactions={transactions}
              theme={theme}
              totalInitialBalance={totalInitialBalance}
              totalNetworth={totalNetworth}
            />

            <HomeBarChart transactions={transactions} />

            <HomeCompareChart accTotals={accTotals} />

            <HomeDetail
              acc={acc}
              accTotals={accTotals}
              totalNetworth={totalNetworth}
              transactions={transactions}
              goals={goals}
            />
          </div>
        </div>
      </main>
    </>
  );
}
