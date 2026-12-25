import "./DashboardPage.css";
import { useState, useEffect } from "react";
import { Timeframe } from "../../components/Timeframe";
import { save, load } from "../../utils/localStorage";
import { filterByTimeframe } from "../../utils/get";
import { DashboardTop } from "./DashboardTop";
import { DashboardMid } from "./DashboardMid";
import { DashboardTrans } from "./DashboardTrans";
import { Lock } from 'lucide-react'

export function DashboardPage({
  accounts,
  transactions,
  curAccountIndex,
  accTotals,
  goals,
  curGoalId,
  theme,
}) {
  const [dbTimeframe, setDbTimeframe] = useState(load("dbTimeframe") || "all");

  const acc = accTotals[curAccountIndex] || "";
  const accTrans = [...transactions].filter((trans) => trans.accountId === acc.id);
  const accGoals = [...goals].filter((goal) => goal.affectedBy === acc.id);
  const goal = goals.find((g) => g.id === curGoalId);

  const displayTrans = filterByTimeframe(dbTimeframe, accTrans);

  useEffect(() => {
    save("dbTimeframe", dbTimeframe);
  }, [dbTimeframe]);

  return (
    <>
      <title>Dashboard</title>

      <main className="dashboard">
        {accounts.length > 0 || (
          <div className="page-lock">
            <Lock />
            <p>You need an account to make some progress. 😉</p>
          </div>
        )}
        <div className="page-header">
          <div className="page-title">
            <h1>Dashboard</h1>
            <p>You're have been so far! 🫡</p>
          </div>
          <Timeframe timeframe={dbTimeframe} setTimeframe={setDbTimeframe} />
        </div>
        
        <div className="db-area">
          <div className="db-grid-area">
            <DashboardTop acc={acc} accountTrans={accTrans} accGoals={accGoals} />

            <DashboardMid
              displayTrans={displayTrans}
              theme={theme}
              goal={goal}
              dbTimeframe={dbTimeframe}
              acc={acc}
            />

            <DashboardTrans
              acc={acc}
              accounts={accounts}
              displayTrans={displayTrans}
              curAccountIndex={curAccountIndex}
            />
          </div>
        </div>
      </main>
    </>
  );
}
6;
