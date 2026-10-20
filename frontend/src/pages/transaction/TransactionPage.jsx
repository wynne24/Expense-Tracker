import { CurrentAccount } from '../../components/CurrentAccount'
import { TransactionList } from '../../components/TransactionList'
import { Plus, Minus } from 'lucide-react'
import { useState } from 'react'
import './TransactionPage.css'

export function TransactionPage({ accounts }) {
  const [type, setType] = useState('expense');

  const handleTypeChange = () => {
    type === 'expense' ? setType('income') : setType('expense');
  }
  return (
    <>
      <title>Transactions</title>

      <main>
        <div className="page-title">
          <h1>Transactions</h1>
          <p>Let's sprikle some richeness. ✨</p>
        </div>


        {/* <CurrentAccount accounts={accounts} /> */}

        <div className="trans-input-container">
          <form className="add-trans">
            <button 
              className="trans-type" 
              onClick={handleTypeChange}
              type="button"
            >
              {type === 'expense' ? <Minus /> : <Plus />}
            </button>

            <select className="category">
              <option value="day">Food & Drink</option>
              <option value="week">Transportation</option>
              <option value="year">Entertainment</option>
              <option value="month">Shopping</option>
              <option value="">Investment</option>
              <option value="">Health & Fitness</option>
              <option value="">Education</option>
              <option value="">Travel</option>
              <option value="">Personal Care</option>
              <option value="">Gifts & Donations</option>
              <option value="">Utilities</option>
              <option value="">Other</option>
            </select>

            <label htmlFor="amount">Amount</label>
            <input id="amount" type="text" />

            <label htmlFor="note">Note</label>
            <input id="note" type="text" />

            <button className="add-plus" type="submit">
              <Plus />
            </button>
          </form>
        </div>

        <div className="current-mission">
          max spend amount from goal appear here
          as a progress-bar
          if spent over max, display pig dead and mission fail.try again next month/week etc
          goal can set as a level.
        </div>

        {/* <div className="history-container"> */}
        <div className="trans-history">
          <div className="list-header">
            <div>
              <p className="name">Transactions History</p>
              <select className="filter">
                <option value="day">Most Recent</option>
                <option value="week">Most Spent</option>
                <option value="year">Least Spent</option>
                <option value="month">Category</option>
                <option value="all">All</option>
              </select>
            </div>

            <select className="filter">
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
              <option value="all">All</option>
            </select>
          </div>

          <TransactionList />
        </div>
        {/* </div> */}

        piggy's trick! try to use bank account for transactions to prevent physical money loss🤯
      </main>
    </>
  );
}