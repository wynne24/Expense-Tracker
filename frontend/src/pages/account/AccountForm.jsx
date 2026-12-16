import './AccountForm.css'
import { X, PiggyBank } from 'lucide-react'
import { NumericFormat } from 'react-number-format'
import { useState, useRef } from 'react'
import { accountIcons } from '../../assets/Icons'
import { currencies} from '../../data/currency'

const newAccount = {
  icon: "piggy-bank",
  name: "New Account",
  type: "cash",
  currency: "฿",
  description: "",
  balance: 0,
};

export function AccountForm({ dialogRef, addAccount }) {
  const [account, setAccount] = useState(newAccount);

  const inputRef = useRef(null);

  const closeAccountForm = () => {
    dialogRef.current.close();
  }

  const handleCurrency = (e) => {
    setAccount(cur => ({...cur,
      currency: e.target.value
    }));
  }

  const handleNameChange = (e) => {
    const v = e.target.value;
    v ? setAccount(cur => ({...cur, name: v})) : 
    setAccount(cur => ({...cur, name: 'New Account'}));
  }

  const handleIconChange = (e) => {
    setAccount(cur => ({...cur, icon: e.target.value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!account.balance) {
      inputRef.current.focus();
      return;
    }

    addAccount(account);
    closeAccountForm();
    setAccount(newAccount);
    e.currentTarget.reset();
  }

  return (
    <>
      <dialog ref={dialogRef}>
        <form 
          method="dialog"
          onSubmit={handleSubmit}
        >
          <div className="form-header">
            <p>{account.name}</p>
            <button type="button" onClick={closeAccountForm}>
              <X />
            </button>
          </div>

          <div className="icon-selector">
            <label htmlFor="create-piggy-bank">
              <PiggyBank />
              <input id="create-piggy-bank" type="radio" name="create-icon-pick" 
                onChange={handleIconChange}
                defaultChecked
              />
            </label>

            {accountIcons.map((icon) => {
              return (
                <label key={icon.id} htmlFor={`create-${icon.id}`}>
                  <icon.svg />
                  <input id={`create-${icon.id}`} type="radio" name="create-icon-pick" 
                    onChange={handleIconChange}
                  />
                </label>
              );
            })}
          </div>

          <div className="input-container">
            <div className="name-input">
              <div className="text-input">
                <p>Account name</p>

                <input 
                  name="account-name"
                  id="account-name" 
                  type="text" 
                  placeholder="Name" 
                  autoComplete="off"
                  autoFocus
                  onChange={handleNameChange}
                />
              </div>

              <div className="select-input">
                <p>Type</p>

                <select value={account.type} onChange={(e) => {
                  setAccount(cur => ({...cur, type: e.target.value}))}
                }>
                  <option value="cash">Cash</option>
                  <option value="bank-account">Bank Account</option>
                  <option value="credit-card">Credit Card</option>
                  <option value="investment-port">Investment Port</option>
                </select>
              </div>
            </div>

            <div className="start-amount-input">
              <div className="text-input">
                <p>Initial balance</p>

                <NumericFormat
                  value={account.balance === 0 ? "" : account.balance}
                  getInputRef={inputRef}
                  thousandSeparator=","
                  decimalScale={2}
                  allowNegative={false}
                  placeholder={`${account.currency}0.00`}
                  onValueChange={(e) => {
                    setAccount(cur => ({...cur, balance: e.floatValue ?? 0}))
                  }}
                />
              </div>

              <div className="select-input">
                <p>Currency</p>
                
                <select value={account.currency} onChange={handleCurrency}>
                  {currencies.map((c) => (
                    <option key={c.code} value={c.symbol}>
                      {`${c.symbol} ${c.code} ${c.name}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="text-input">
            <p>Description</p>
            <input 
              type="text"
              onChange={(e) => {
                setAccount(cur => ({...cur, description: e.target.value}))
              }}
            />
          </div>

          <button 
            className="submit-form-btn" 
            type="submit"
          >Create</button>
        </form>
      </dialog>
    </>
  );
}
