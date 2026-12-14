import { ChartLine } from "lucide-react";
import { TransactionChart } from "../transaction/TransactionChart";
import { LineChart } from "../../components/charts/LineChart";
import { GoalCard } from "../goal/GoalCard";
import { NavLink } from "react-router";

export function DashboardMid({ displayTrans, theme, goal, dbTimeframe, acc }) {

  return (
    <div className="db-chart-container">
      <TransactionChart transactions={displayTrans} theme={theme} acc={acc} />

      <div className="db-chart-box">
        {goal ? goal?.affectedBy === acc.id || goal?.affectedBy === 'all' ? (
          <NavLink to="/goals" style={{ textDecoration: "none" }}>
            <GoalCard goal={goal} style={{ margin: "0" }} />
          </NavLink>
          ) : <div className="no-account">Nothing going on yet...🥲</div>
          : null
        }

        <div className="db-line-chart">
          <div className="db-chart-header">
            <ChartLine />
            <p>Income vs Expense</p>
          </div>

          <div className="line-chart">
            <LineChart
              theme={theme}
              displayTrans={displayTrans}
              dbTimeframe={dbTimeframe}
              acc={acc}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
