import { BanknoteArrowDown, BanknoteArrowUp, Notebook } from 'lucide-react'
import { TransactionList } from '../../components/TransactionList'
import { total, dateDisplay, money, idToName } from "../../utils/format";
import { getColor, filterByTransType } from "../../utils/get";
import { getIcon, categoryIcons } from '../../assets/Icons'
import { useState } from 'react';

export function DashboardTrans({ acc, accounts, curAccountIndex, displayTrans }) {
  const [listType, setListType] = useState('all')

  const mostEarned = filterByTransType('income', displayTrans)
    .reduce((max, tran) => {
      return !max || tran.amount > max.amount ? tran : max;
    }, null);

  const mostSpent = filterByTransType('expense', displayTrans)
    .reduce((max, tran) => {
      return !max || tran.amount > max.amount ? tran : max;
    }, null);
  
  const transTotal = (type) => {
    switch (type) {
      case 'income':
        return acc.income;
      case 'expense':
        return acc.expense;
      case 'all':
        return acc.income - acc.expense;
    }
  }

  return (
    <div className="db-trans-container">
      <div className="db-trans-box">
        <div className="account-list account-trans-list">
          <div className="list-header">
            <div>
              <p>Recent Transactions</p>
              <select 
                className="filter"
                value={listType}
                onChange={e => setListType(e.target.value)}
              >
                <option value="all">All</option>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="income-expense">
              <div>
                <p className="total">
                  {total(acc.currency || "", transTotal(listType) || 0)}
                </p>
              </div>
            </div>
          </div>

          <TransactionList
            acc={acc}
            transactions={filterByTransType(listType, displayTrans)}
          />
        </div>
          

        <div className="most-trans">
          <div className="small-card">
            <div className="list-header most-spend first">
              <div className="title">
                <BanknoteArrowDown />
                <p>Most Spent</p>
              </div>
            </div>
            <div className="card-info">
              <p className="cate-name" style={{color: "var(--down)"}}>{idToName(mostSpent?.category)}</p>
              <div className="category">
                {mostSpent ? getIcon(mostSpent?.category, categoryIcons, getColor(mostSpent?.type, mostSpent?.category)) : null}
                <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostSpent?.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p className='text-note'>{mostSpent?.note || "None"}</p>
                <p className="db-date"> {mostSpent ? `| ${dateDisplay(mostSpent?.date)}` : null}</p>
              </div>
            </div>
          </div>

          <div className="small-card">
            <div className="list-header most-income second">
              <div className="title">
                <BanknoteArrowUp />
                <p>Most Earned</p>
              </div>
            </div>
            <div className="card-info">
              <p className="cate-name" style={{color: "var(--up)"}}>{idToName(mostEarned?.category)}</p>
              <div className="category">
                {mostEarned ? getIcon(mostEarned?.category, categoryIcons, getColor(mostEarned?.type, mostEarned?.category)) : null}
                <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostEarned?.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p className='text-note'>{mostEarned?.note || "None"}</p>
                <p className="db-date">{mostEarned ? `| ${dateDisplay(mostEarned?.date)}` : null}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}