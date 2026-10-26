import './AccountHistory.css'
import { money, total } from '../../utils/format'
import { getTxSum, getCur } from '../../utils/get'
import { TransactionList } from '../../components/TransactionList'

export function AccountHistory({ accounts, transactions }) {


  return (
    <div className="history-container">
      <div className="list-container">
        <div className="today-list">
          <div className="list-header">
            <div className="name">
              <p>Nov 13</p>
              <p className="sub-text">Today</p>

              <select className="filter">
                <option value="">Category</option>
                <option value="">Income</option>
                <option value="">Expense</option>
              </select>
            </div>

            <p>{total(getCur(accounts).currency, getTxSum(transactions))}</p>
          </div>

          <TransactionList accounts={accounts} transactions={transactions} />
        </div>
      </div>

      <div className="list-container">
        {accounts.map((account) => {
          if (account.current === true)
          return (
            <div key={account.id} className="account-list">
              <div className="list-header">
                <div className="name">
                  <p>{account.name}</p>
                  <p className="sub-text">Transactions</p>
                  <select className="filter">
                    <option value="">All</option>
                    <option value="">Day</option>
                    <option value="">Week</option>
                    <option value="">Month</option>
                    <option value="">Year</option>
                  </select>
                </div>
                
                <div className="income-expense">
                  <div>
                    <p className="sub-text">Income</p>
                    <p className="total-income">+{account.currency}{money(account.income)}</p>
                  </div>
                  <div>
                    <p className="sub-text">Expense</p>
                    <p className="total-expense">-{account.currency}{money(account.expense)}</p>
                  </div>
                  <div>
                    <p className="sub-text">Total</p>
                    <p className="total">{total(account.currency, getTxSum(transactions))}</p>
                  </div>
                </div>
              </div>
              
              <TransactionList 
                accounts={accounts} 
                transactions={transactions.filter(trans => trans.accountId === account.id)} 
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}