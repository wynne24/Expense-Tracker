import { Goal, Wallet, BanknoteArrowUp, BanknoteArrowDown } from 'lucide-react'
import { money } from '../../utils/format.js'
import { getPercent } from '../../utils/get.js'

export function DashboardTop({ acc, accGoals }) {
  const totalTrans = acc.income + acc.expense;
  const goalSuccess = accGoals.filter((goal) => goal.status === "complete").length;
  const goalFailed = accGoals.filter((goal) => goal.status === "fail").length;
  const growthPercent = ((acc.curBalance - acc.balance) / acc.balance) * 100 || 0;

  return (
    <div className="db-top-container">
      <div className="small-card">
        <div className="list-header first">
          <div className="header">
            <Wallet />
            Total Balance
          </div>
        </div>
        <div className="card-info">
          <div className="total-box">
            <p className="total">
              {acc.curBalance < 0 && "-"}
              <span className="acc-currency">{acc.currency}</span>
              {money(Math.abs(acc.curBalance) || 0)}
            </p>
            <p className="percent" style={{color: acc.curBalance < acc.balance ? "var(--down)" : "var(--up)"}}>
              {growthPercent > 0 ? "+" : growthPercent === 0 ? "" : "-"}{money(Math.abs(growthPercent).toFixed(2))}%
            </p>
          </div>
          <p className="percent">Initial Balance: <span className="acc-currency">{acc.currency}</span>{money(acc.balance || 0)}</p>
        </div>
      </div>

      <div className="small-card">
        <div className="list-header second">
          <div className="header">
            <BanknoteArrowUp />
            Total Income
          </div>
        </div>
        <div className="card-info">
          <p className="total"><span className="acc-currency">{acc.currency}</span>{money(acc.income || 0)}</p>
          <p className="percent green">{getPercent(acc.income, totalTrans).toFixed(2)}%</p>
        </div>
      </div>

      <div className="small-card">
        <div className="list-header third">
          <div className="header">
            <BanknoteArrowDown />
            Total Expense
          </div>
        </div>
        <div className="card-info">
          <p className="total"><span className="acc-currency">{acc.currency}</span>{money(acc.expense || 0)}</p>
          <p className="percent red">{getPercent(acc.expense, totalTrans).toFixed(2)}%</p>
        </div>
      </div>

      <div className="small-card">
        <div className="list-header fourth">
          <div className="header">
            <Goal />
            Completed Goals
          </div>
        </div>

        <div className="goal-info-box">
          <div className="goal-info">
            <p className="green total">{goalSuccess}</p>
            <p className="percent">Success</p>
          </div>

          <div className="goal-info">
            <p className="red total">{goalFailed}</p>
            <p className="percent">Failed</p>
          </div>
        </div>
      </div>
    </div>
  );
}