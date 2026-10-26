import { total } from '../../utils/format.js'
import { getCur, getTxSum } from '../../utils/get.js'
import { TransactionList } from '../../components/TransactionList'
import { TransactionChart } from './TransactionChart.jsx'
import './TransactionHistory.css'

export function TransactionHistory({ transactions, accounts, theme}) {
  return (
    <div className="trans-history-container">
      <div className="list-container">
        <div className="trans-history">
          <div className="list-header">
            <div>
              <p className="name">Transactions History</p>
              <select className="filter">
                <option value="most-recent">Most Recent</option>
                <option value="most-spent">Most Spent</option>
                <option value="least-spent">Least Spent</option>
                <option value="category">Category</option>
                <option value="all">All</option>
              </select>
            </div>

            <p>{total(getCur(accounts).currency, getTxSum(transactions))}</p>
          </div>
          

          <TransactionList transactions={transactions} accounts={accounts} />
        </div>
      </div>

      <TransactionChart transactions={transactions} accounts={accounts} theme={theme} />
    </div>
  );
}