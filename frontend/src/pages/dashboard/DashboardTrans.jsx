import { Notebook } from 'lucide-react'
import { TransactionList } from '../../components/TransactionList'
import { total, dateDisplay, money, idToName } from "../../utils/format";
import { getTxSum, getColor, filterByTransType } from "../../utils/get";
import { getIcon, categoryIcons } from '../../assets/Icons'
import { useState } from 'react';

export function DashboardTrans({ acc, accounts, curAccountIndex, displayTrans }) {
  const [listType, setListType] = useState('all')

  const mostSpend = displayTrans.length ?
    displayTrans.reduce((max, cur) => cur.amount > max.amount ? cur : max) : "";
  const mostEarned = displayTrans.length ?
    displayTrans.reduce((max, cur) => cur.amount < max.amount ? cur : max) : "";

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
                      {total(account.currency, getTxSum(displayTrans))}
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
              <p>Most Spend</p>
              <p className="db-date">{dateDisplay(mostSpend.date)}</p>
            </div>
            <div className="card-info">
              <p className="cate-name">{idToName(mostSpend.category)}</p>
              <div className="category">
                {getIcon(mostSpend.category, categoryIcons, getColor(mostSpend.type, mostSpend.category))}
                <p className="total">{acc.currency}{money(mostSpend.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p>{mostSpend.note || "None"}</p>
              </div>
            </div>
          </div>

          <div className="small-card">
            <div className="list-header most-income second">
              <p>Most Earned</p>
              <p className="db-date">{dateDisplay(mostEarned.date)}</p>
            </div>
            <div className="card-info">
              <p className="cate-name">{idToName(mostEarned.category)}</p>
              <div className="category">
                {getIcon(mostEarned.category, categoryIcons, getColor(mostEarned.type, mostEarned.category))}
                <p className="total">{acc.currency}{money(mostEarned.amount || 0)}</p>
                
              </div>
              <div className="note">
                <Notebook />
                <p>{mostEarned.note || "None"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}