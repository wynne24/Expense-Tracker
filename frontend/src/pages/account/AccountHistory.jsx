import "./AccountHistory.css";
import { total } from "../../utils/format";
import { getTxSum, filterByTimeframe, filterByTransType } from "../../utils/get";
import { TransactionList } from "../../components/TransactionList";
import { useState } from "react";
import dayjs from "dayjs";

export function AccountHistory({ accounts, transactions, curAccountIndex }) {
  const [todayType, setTodayType] = useState('all');
  const [timeframe, setTimeframe] = useState('all');

  const todayList = filterByTransType(todayType, filterByTimeframe('day', transactions));
  const accountList = filterByTimeframe(timeframe, transactions);

  return (
    <div className="history-container">
      <div className="list-container">
        <div className="today-list">
          <div className="list-header">
            <div>
              <p className="name">{dayjs().format('ddd D')}</p>
              <p className="sub-text">Today</p>

              <select 
                className="filter"
                value={todayType}
                onChange={e => setTodayType(e.target.value)}
              >
                <option value="all">All</option>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <p>{total(accounts[curAccountIndex]?.currency || '', getTxSum(todayList))}</p>
          </div>

          <TransactionList acc={accounts[curAccountIndex]} transactions={todayList} />
        </div>
      </div>

      <div className="list-container">
        {accounts.map((account, i) => {
          if (i !== curAccountIndex) return null;
          return (
            <div key={account.id} className="account-list">
              <div className="list-header">
                <div>
                  <p className="name">{account.name}</p>
                  <p className="sub-text">Transactions</p>
                  <select className="filter"
                  onChange={e => setTimeframe(e.target.value)}>
                    <option value="all">All</option>
                    <option value="day">Day</option>
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                    <option value="year">Year</option>
                  </select>
                </div>

                <div className="income-expense">
                  <div>
                    <p className="total">
                      {total(account.currency, getTxSum(transactions))}
                    </p>
                  </div>
                </div>
              </div>

              <TransactionList
                acc={accounts[curAccountIndex]}
                transactions={accountList}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
