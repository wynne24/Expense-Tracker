import { getPercent, filterByTransType } from "../../utils/get";
import { idToName, money } from "../../utils/format";
import { WalletMinimal, Notebook, Coins, HandCoins, Rocket, Wallet, ArrowLeftRight, Goal } from "lucide-react";
import { getIcon, accountIcons } from '../../assets/Icons'
import './HomeDetail.css'


export function HomeDetail({ acc, accTotals, totalNetworth, transactions, goals }) {
  const mostEarned = filterByTransType('income', transactions)
    .reduce((max, tran) => {
      return !max || tran.amount > max.amount ? tran : max;
    }, null);

  const mostSpent = filterByTransType('expense', transactions)
    .reduce((max, tran) => {
      return !max || tran.amount > max.amount ? tran : max;
    }, null);
  
  const incomeTrans = [...transactions].filter((tran) => tran.type === "income");
  const expenseTrans = [...transactions].filter((tran) => tran.type === "expense");
  const completedGoals = [...goals].filter((g) => g.status === "complete");
  const failedGoals = [...goals].filter((g) => g.status === "fail");

  return (
    <div className="home-detail">
      <div className="acc-networth">
        <div className="networth-header second">
          <WalletMinimal />
          <p>Accounts Net Worth</p>
        </div>
        <div className="acc-networth-data">
          {accTotals.sort((a, b) => b.curBalance - a.curBalance).map((acc) => {
            return (
              <div key={acc.id} className="acc-balance-list">
                <div className="title">
                  {getIcon(acc.icon, accountIcons)}
                  <p className="acc-name">{acc.name}</p>
                </div>
                <div className="info">
                  <p>
                    {acc.curBalance >= 0 || "-"}
                    <span className="acc-currency">{acc.currency}</span>
                    {money(Math.abs(acc.curBalance))}
                  </p> 
                  <p style={{color: "var(--text-disabled)", fontWeight: "500"}}>|</p>
                  <p className="percent">{getPercent(acc.curBalance, totalNetworth).toFixed(2)}%</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="home-most-trans">
        <div className="home-most">
          <div className="networth-header third">
            <HandCoins />
            <p>Most Earned</p>
          </div>

          <div className="home-info">
            <p className="cate-name" style={{color: "var(--up)"}}>{idToName(mostEarned?.category)}</p>
            <div className="category">
              <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostEarned?.amount || 0)}</p>
              
            </div>
            <div className="note">
              <Notebook />
              <p>{mostEarned?.note || "None"}</p>
            </div>
          </div>
        </div>

        <div className="home-most">
          <div className="networth-header third">
            <Coins />
            <p>Most Spent</p>
          </div>

          <div className="home-info">
            <p className="cate-name" style={{color: "var(--down)"}}>{idToName(mostSpent?.category)}</p>
            <div className="category">
              <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostSpent?.amount || 0)}</p>
              
            </div>
            <div className="note">
              <Notebook />
              <p>{mostSpent?.note || "None"}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="total-records">
        <div className="networth-header fourth">
          <Rocket />
          <p>Activity Records</p>
        </div>
        
        <div className="records-info">
          <span><Wallet />Accounts</span>
          <p>{accTotals.length}</p>
          <span><ArrowLeftRight />Transactions</span>
          <div className="flex-box" style={{justifyContent: "space-evenly"}}>
            <p style={{color: "var(--up)"}}>{incomeTrans.length}</p>
            <p style={{color: "var(--text-disabled"}}>|</p>
            <p style={{color: "var(--down)"}}>{expenseTrans.length}</p>
            <p style={{color: "var(--text-disabled"}}>|</p>
            <p>{transactions.length}</p>
          </div>
          <span><Goal />Goals</span>
          <div className="flex-box" style={{justifyContent: "space-evenly"}}>
            <p style={{color: "var(--up)"}}>{completedGoals.length}</p>
            <p style={{color: "var(--text-disabled"}}>|</p>
            <p style={{color: "var(--down)"}}>{failedGoals.length}</p>
            <p style={{color: "var(--text-disabled"}}>|</p>
            <p>{goals.length}</p>
          </div>
      </div>
      </div>
    </div>
  );
}