import { Pizza, NotebookPen } from 'lucide-react'
import './TransactionList.css';

export function TransactionList() {
  return (
    <ul className="list">
      <li>
        <div className="list-detail">
          <div className="category">
            <Pizza />
            <p >Food & Drink</p>
          </div>

          <div className="note">
            <NotebookPen />
            <p>McDonald's</p>
          </div>
        </div>

        <div>
          <div className="note">
            <Pizza />
            <p>Wallet name</p>
          </div>

          <p className="transaction">-$269.00</p>
        </div>
      </li>
    </ul>
  );
}