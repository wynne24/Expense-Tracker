import { Goal, Wallet, BanknoteArrowUp, BanknoteArrowDown } from 'lucide-react'
import { money } from '../../utils/format.js'
import { getPercent } from '../../utils/get.js'

export function DashboardTop({ acc, accGoals }) {
  const totalTrans = acc.income + acc.expense;
  const goalSuccess = accGoals.filter((goal) => goal.status === "completed").length;
  const goalFailed = accGoals.filter((goal) => goal.status === "failed").length;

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
          <p className="total">{acc.currency}{money(acc.balance + acc.income + acc.expense)}</p>
          <p className="percent">Initial Balance: {acc.currency}{money(acc.balance)}</p>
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
          <p className="total">{acc.currency}{money(acc.income)}</p>
          <p className="percent green">{getPercent(acc.income, totalTrans)}%</p>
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
          <p className="total">{acc.currency}{money(acc.expense)}</p>
          <p className="percent red">{getPercent(acc.expense, totalTrans)}%</p>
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