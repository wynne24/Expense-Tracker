import './AccountForm.css'
import { X, PiggyBank } from 'lucide-react'
import { NumericFormat } from 'react-number-format'
import { useEffect, useState, useRef } from 'react'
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

export function AccountEditForm({ editRef, listAccountForm, selectedAcc, updateAcc }) {
  const [account, setAccount] = useState(newAccount);

  useEffect(() => {
    if (selectedAcc) setAccount({...selectedAcc});
  }, [selectedAcc]);

  const inputRef = useRef(null);

  const closeAccountForm = () => {
    editRef.current.close();
    listAccountForm();
  }

  const handleCurrency = (e) => {
    setAccount(cur => ({...cur, currency: e.target.value}));
  }

  const handleNameChange = (e) => {
    setAccount(cur => ({...cur, name: e.target.value}));
  }

  const handleIconChange = (e) => {
    setAccount(cur => ({...cur, icon: e.target.id}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!account.balance) {
      inputRef.current.focus();
      return;
    }

    updateAcc(account);
    closeAccountForm();
  }

  return (
    <>
      <dialog ref={editRef}>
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
            <label htmlFor="piggy-bank">
              <PiggyBank />
              <input id="piggy-bank" type="radio" name="icon-pick" 
                onChange={handleIconChange}
              />
            </label>

            {accountIcons.map((icon) => {
              return (
                <label key={icon.id} htmlFor={icon.id}>
                  <icon.svg />
                  <input id={icon.id} type="radio" name="icon-pick" 
                    onChange={handleIconChange}
                    checked={account.icon === icon.id}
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
                  value={account.name}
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
                  getInputRef={inputRef}
                  thousandSeparator=","
                  decimalScale={2}
                  allowNegative={false}
                  placeholder={`${account.currency}0.00`}
                  isAllowed={(v) => v.value.length <= 13}
                  value={account.balance}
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
              value={account.description}
              maxLength="110"
              onChange={(e) => {
                setAccount(cur => ({...cur, description: e.target.value}))
              }}
            />
          </div>

          <button 
            className="submit-form-btn" 
            type="submit"
          >Save</button>
        </form>
      </dialog>
    </>
  );
}
