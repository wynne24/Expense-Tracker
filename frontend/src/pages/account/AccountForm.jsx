import './AccountForm.css'
import { X, PiggyBank } from 'lucide-react'
import { NumericFormat } from 'react-number-format'
import { useState, useRef } from 'react'
import { accountIcons } from '../../assets/Icons'
import { currencies} from '../../data/currency'

const newAccount = {
  icon: "piggy-bank",
  name: "",
  type: "cash",
  currency: "฿",
  description: "",
  balance: 0,
};

export function AccountForm({ dialogRef, addAccount, accounts }) {
  const [account, setAccount] = useState(newAccount);
  const [isExist, setIsExist] = useState(false);

  const inputRef = useRef(null);
  const nameInputRef = useRef(null);
  const formRef = useRef(null);

  const closeAccountForm = () => {
    dialogRef.current.close();
    formRef.current.reset();
    setIsExist(false);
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
    setIsExist(accounts.some(acc => acc.name === v));
  }

  const handleIconChange = (e) => {
    setAccount(cur => ({...cur, icon: e.target.value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isExist || !account.name) {
      nameInputRef.current.focus();
      return;
    }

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
          ref={formRef}
          method="dialog"
          onSubmit={handleSubmit}
        >
          <div className="form-header">
            <p>{account.name || "New Account"}</p>
            <button type="button" onClick={closeAccountForm}>
              <X />
            </button>
          </div>

          <div className="icon-selector">
            <label>
              <PiggyBank />
              <input type="radio" name="create-icon-pick" 
                value="piggy-bank"
                onChange={handleIconChange}
                checked={account.icon === "piggy-bank"}
              />
            </label>

            {accountIcons.map((icon) => {
              return (
                <label key={icon.id}>
                  <icon.svg />
                  <input type="radio" name="create-icon-pick" 
                    value={icon.id}
                    checked={account.icon === icon.id}
                    onChange={handleIconChange}
                  />
                </label>
              );
            })}
          </div>

          <div className="input-container">
            <div className="name-input">
              <div className="text-input">
                <div className='texts-container'>
                  <p>Account name</p>
                  {isExist && <p className='sub' style={{color: "var(--down)"}}>This name existed!</p>}
                </div>

                <input
                  ref={nameInputRef}
                  name="account-name"
                  id="account-name" 
                  type="text" 
                  placeholder="Name" 
                  autoComplete="off"
                  autoFocus
                  maxLength="24"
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
                  isAllowed={(v) => v.value.length <= 13}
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
              maxLength="110"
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
