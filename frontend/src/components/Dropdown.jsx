import { Plus, Wallet, Goal, ArrowLeftRight } from 'lucide-react'
import { useState } from "react";
import './Dropdown.css'

export function Dropdown({ addAccForm, addTranForm, addGoalForm }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="add-dropdown">
      <button 
        className="add-plus dropdown-btn"
        onClick={() => setIsOpen((cur) => !cur)}>
        <Plus />
      </button>

      {isOpen && 
        <>
        <div 
          onClick={() => setIsOpen(false)}
          style={{position: "fixed", inset: 0, zIndex: 10}}
        />

        <ul className="dropdown-menu">
          <li>
            <button onClick={addAccForm}>
              <Wallet />
              Add Account
            </button>
          </li>
          <li>
            <button onClick={addTranForm}
              style={{
              borderTop: "1px solid var(--list-line)",
              borderBottom: "1px solid var(--list-line)"
            }}
              >
              <ArrowLeftRight />
              Add Transaction
            </button>
          </li>
          <li>
            <button onClick={addGoalForm}>
              <Goal />
              Add Goal
            </button>
          </li>
        </ul>
        </>
      }
    </div>
  );
}