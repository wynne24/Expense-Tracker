import { NotebookPen } from 'lucide-react'
import { money, idToName } from '../utils/format'
import { getIcon, accountIcons, categoryIcons } from '../assets/Icons'
import { getColor } from '../utils/get'
import './TransactionList.css';

export function TransactionList({ accounts, transactions }) {
  
  const getAccountById = (accountId) => {
    return accounts.find(acc => acc?.id === accountId);
  }

  return (
      <ul className="list">
        {transactions.length > 0 ? transactions.map((trans) => {
          return (
            <li key={trans.id}>
              <div className="list-detail">
                <div className="category">
                  {getIcon(trans.category, categoryIcons, getColor(trans.type, trans.category))}
                  <p >{idToName(trans.category)}</p>
                </div>

                {trans.note &&
                <div className="note trans-note">
                  <NotebookPen />
                  <p>{trans.note}</p>
                </div>
                }
              </div>

              <div>
                <div className="note use-account">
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
        }) : <div className="no-account">Nothing here...🥲</div>}
     </ul>
  );
}