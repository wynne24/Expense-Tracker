import { numberInput } from '../../utils/strict.js'
import { TransactionList } from '../../components/TransactionList'
import { Plus, BanknoteArrowDown, BanknoteArrowUp, Flame } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ExpensePieChart } from '../../components/PieChart.jsx'
import { expenseCategories, incomeCategories } from '../../data/category.js'
import './TransactionPage.css'
import { accountIcons } from '../../assets/Icons.jsx'

export function TransactionPage({ addTransaction, transactions, accounts }) {
  const 
  [typeToggle, setTypeToggle] = useState(true),
  [transaction, setTransaction] = useState({});
  
  useEffect(() => {
    setTransaction(cur => ({...cur, 
      type: typeToggle ? 'expense' : 'income',
      category: typeToggle ? 'food-&-drink' : 'salary',
    }));
  }, [typeToggle]);

  const handleTypeChange = () => {
    typeToggle ? setTypeToggle(false) : setTypeToggle(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addTransaction(transaction);
    setTransaction(newTransaction);
    e.currentTarget.reset();
  };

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
                  style={{backgroundColor: typeToggle ? '#f75555' : '#72c060'}}
                  className="trans-type" 
                  onClick={handleTypeChange}
                  type="button"
                >
                  {typeToggle ? <BanknoteArrowDown /> : <BanknoteArrowUp />}
                </button>
              
                <select id="category" value={transaction.category} onChange={(e) => {
                  setTransaction(cur => ({...cur, category: e.target.value}))}
                }>
                  {typeToggle ? (expenseCategories.map((category) => {
                    return <option key={category.id} value={category.id}>{category.name}</option>
                  })
                  ) : (incomeCategories.map((category) => {
                    return <option key={category.id} value={category.id}>{category.name}</option>
                  }))}
                </select>
              </div>

              <div className="input-container">
                <input 
                  id="amount" 
                  type="number" 
                  placeholder="Amount" 
                  value={transaction.amount}
                  onKeyDown={numberInput}
                  onChange={(e) => {
                    setTransaction(cur => ({...cur, amount: Number(e.target.value)}));
                  }}
                  autoComplete="off"/>
                <input 
                  id="note" 
                  type="text" 
                  placeholder="Note" 
                  onChange={(e) => {
                    setTransaction(cur => ({...cur, note: e.target.value}));
                  }}
                  autoComplete="off" />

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

                <p>-$300.00</p>
              </div>
              

              <TransactionList transactions={transactions} accounts={accounts} />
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