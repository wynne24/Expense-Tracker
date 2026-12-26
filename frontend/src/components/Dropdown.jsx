import { Plus, Wallet, Goal, ArrowLeftRight } from 'lucide-react'
import { useState } from "react";
import './Dropdown.css'

export function Dropdown({ addAccForm, addTranForm, addGoalForm, accounts }) {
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
            <button onClick={() => {
              addAccForm();
              setIsOpen(false);
            }}>
              <Wallet />
              Add Account
            </button>
          </li>


          {accounts.length > 0 && (<li>
            <button onClick={() => {
              addTranForm();
              setIsOpen(false);
            }}
              style={{
              borderTop: "1px solid var(--list-line)",
              borderBottom: "1px solid var(--list-line)"
            }}>
              <ArrowLeftRight />
              Add Transaction
            </button>
          </li>
          )}


          {accounts.length > 0 && (<li>
            <button onClick={() => {
              addGoalForm();
              setIsOpen(false);
            }}>
              <Goal />
              Add Goal
            </button>
          </li>
          )}
        </ul>
        </>
      }
    </div>
  );
}