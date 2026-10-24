import { NotebookPen } from 'lucide-react'
import { money, idToName } from '../utils/format'
import { getIcon, accountIcons, categoryIcons } from '../assets/Icons'
import { incomeCategories, expenseCategories } from '../data/category'
import './TransactionList.css';

export function TransactionList({ accounts, transactions }) {
  
  const getAccountById = (accountId) => {
    return accounts.find(acc => acc.id === accountId);
  }

  const getColoryById = (transType, id) => {
    const category = transType === 'income' ? 
      incomeCategories.find(cat => cat.id === id) :
      expenseCategories.find(cat => cat.id === id);
    return category?.color;
  }

  return (
      <ul className="list">
        {transactions.map((trans) => {
          return (
            <li key={trans.id}>
              <div className="list-detail">
                <div className="category">
                  {getIcon(trans.category, categoryIcons, getColoryById(trans.type, trans.category))}
                  <p >{idToName(trans.category)}</p>
                </div>

                <div className="note">
                  <NotebookPen />
                  <p>{trans.note}</p>
                </div>
              </div>

              <div>
                <div className="note">
                  {getIcon(getAccountById(trans.accountId).icon, accountIcons)}
                  <p>{getAccountById(trans.accountId).name}</p>
                </div>

     
                <p 
                  style={{color: trans.type === 'income' ? '#77ad77' : '#be8080'}}
                  className="transaction">
                    {trans.type === 'income' ? '+' : '-'}
                    {getAccountById(trans.accountId).currency}
                    {money(trans.amount)}
                </p>
           
              </div>
            </li>
          );
        })}
     </ul>
  );
}