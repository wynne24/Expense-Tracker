import { numberInput } from '../../utils/strict.js'
import { TransactionList } from '../../components/TransactionList'
import { Plus, BanknoteArrowDown, BanknoteArrowUp, Flame } from 'lucide-react'
import { useState } from 'react'
import { ExpensePieChart } from '../../components/PieChart.jsx'
import './TransactionPage.css'

export function TransactionPage({ accounts }) {
  const 
  [type, setType] = useState('expense'),
  [amount, setAmount] = useState("");

  const handleTypeChange = () => {
    type === 'expense' ? setType('income') : setType('expense');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    e.currentTarget.reset();
  };

  const [transactions] = useState([
    { id: 1, category: 'Food', amount: 150 },
    { id: 2, category: 'Transport', amount: 75 },
    { id: 3, category: 'Shopping', amount: 120 },
    { id: 4, category: 'Food', amount: 119 },
  ]);

  return (
    <>
      <title>Transactions</title>

      <main>
        <div className="page-header">
          <div className="page-title">
            <h1>Transactions</h1>
            <p>Let's sprikle some richeness. ✨</p>
          </div>

          <select className="timeframes">
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
            <option value="ytd">YTD</option>
            <option value="all">All</option>
          </select>
        </div>

        <div className="trans-container">
          <div className="trans-input-container">
            <form 
              className="add-trans"
              onSubmit={handleSubmit}
            >
              {/* <p>What's up vallnila face!</p> */}
              <div className="input-container">
                <button 
                  className="trans-type" 
                  onClick={handleTypeChange}
                  type="button"
                >
                  {type === 'expense' ? <BanknoteArrowDown /> : <BanknoteArrowUp />}
                </button>
              
                <select id="category">
                  <option value="food-drink">Food & Drink</option>
                  <option value="transportation">Transportation</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="shopping">Shopping</option>
                  <option value="investment">Investment</option>
                  <option value="health-fitness">Health & Fitness</option>
                  <option value="education">Education</option>
                  <option value="travel">Travel</option>
                  <option value="personal-care">Personal Care</option>
                  <option value="gifts-donations">Gifts & Donations</option>
                  <option value="utilities">Utilities</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="input-container">
                <input 
                  id="amount" 
                  type="number" 
                  placeholder="Amount" 
                  value={amount}
                  onKeyDown={numberInput}
                  onChange={(e) => setAmount(e.target.value)}
                  autoComplete="off"/>
                <input id="note" type="text" placeholder="Note" autoComplete="off"/>

                <button className="add-plus" type="submit">
                  <Plus />
                </button>
              </div>

            </form>
          </div>

          <div className="streak-container">
            <div className="streak">
              <div>
                <Flame />
                <p>5 Days Streak! Fire~! Oink!</p>
              </div>
            </div>
          </div>
        </div>

        {/* <CurrentAccount accounts={accounts} /> */}

        {/* <div className="current-mission">
          max spend amount from goal appear here
          as a progress-bar
          if spent over max, display pig dead and mission fail.try again next month/week etc
          goal can set as a level.
        </div> */}
        piggy's trick! try to use bank account for transactions to prevent physical money loss🤯

        <div className="trans-history-container">
          <div className="list-container">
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

                <p>-$300.00</p>
              </div>

              <TransactionList />
            </div>
          </div>

          <div className="list-container">
            <div className="dashboard-content">
              <h2>Overview Dashboard</h2>
              
              {/* Render the chart and pass the live state */}
              <div className="widgets-grid">
                <ExpensePieChart transactions={transactions} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}