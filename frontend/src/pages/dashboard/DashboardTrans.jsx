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

  const mostSpend = filterByTransType('expense', displayTrans)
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
        {accounts.map((account, i) => {
          if (i !== curAccountIndex) return null;
          return (
            <div key={account.id} className="account-list account-trans-list">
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
                      {total(account.currency, transTotal(listType))}
                    </p>
                  </div>
                </div>
              </div>

              <TransactionList
                acc={acc}
                transactions={filterByTransType(listType, displayTrans)}
              />
            </div>
          );
        })}

        <div className="most-trans">
          <div className="small-card">
            <div className="list-header most-spend first">
              <div className="title">
                <BanknoteArrowDown />
                <p>Most Spend</p>
              </div>
              <p className="db-date">{mostSpend ? dateDisplay(mostSpend?.date) : null}</p>
            </div>
            <div className="card-info">
              <p className="cate-name" style={{color: "var(--down)"}}>{idToName(mostSpend?.category)}</p>
              <div className="category">
                {getIcon(mostSpend?.category, categoryIcons, getColor(mostSpend?.type, mostSpend?.category))}
                <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostSpend?.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p>{mostSpend?.note || "None"}</p>
              </div>
            </div>
          </div>

          <div className="small-card">
            <div className="list-header most-income second">
              <div className="title">
                <BanknoteArrowUp />
                <p>Most Earned</p>
              </div>
              <p className="db-date">{mostEarned ? dateDisplay(mostEarned?.date) : null}</p>
            </div>
            <div className="card-info">
              <p className="cate-name" style={{color: "var(--up)"}}>{idToName(mostEarned?.category)}</p>
              <div className="category">
                {mostEarned ? getIcon(mostEarned?.category, categoryIcons, getColor(mostEarned?.type, mostEarned?.category)) : null}
                <p className="total"><span className="acc-currency">{acc.currency}</span>{money(mostEarned?.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p>{mostEarned?.note || "None"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}