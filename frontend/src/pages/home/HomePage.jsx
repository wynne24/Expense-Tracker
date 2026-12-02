import { Plus } from 'lucide-react'
import { HomeTotal } from './HomeTotal'
import { HomeLineChart } from './HomeLineChart';
import { getTxSum, sum } from '../../utils/get'
import './HomePage.css'

export function HomePage({ accounts, curAccountIndex, transactions, accTotals }) {
  const acc = accounts[curAccountIndex];
  
  const totalNetworth = sum(accTotals.map((acc) => acc.curBalance));
  const totalInitialBalance = sum(accounts.map((acc) => acc.balance));
  const totalTrans = getTxSum(transactions);
  const totalIncome = getTxSum(transactions.filter((tran) => tran.type === 'income'));
  const totalOutcome = Math.abs(getTxSum(transactions.filter((tran) => tran.type === 'expense')));

  return (
    <>
      <title>Overview</title>

      <main>
        <div className="page-header">
          <div className="page-title">
            <h1>Overview</h1>
            <p>You're getting richer, great job! 😉</p>
          </div>

          <div className="add-dropdown">
            <button className="add-plus dropdown-btn">
              <Plus />
            </button>
            <ul className="dropdown-menu">
              <li><button>Add Account</button></li>
              <li><button>Add Transaction</button></li>
              <li><button>Add Goal</button></li>
            </ul>
          </div>
        </div>

        <div className="list-container home-container">
          <div className="home-grid-area">
            <HomeTotal 
              transactions={transactions}
              totalTrans={totalTrans} 
              totalIncome={totalIncome} 
              totalOutcome={totalOutcome}
              totalNetworth={totalNetworth}
              totalInitialBalance={totalInitialBalance}
              acc={acc} 
            />

            <HomeLineChart acc={acc} transactions={transactions}/>
          </div>
        </div>
      </main>
    </>
  );
}