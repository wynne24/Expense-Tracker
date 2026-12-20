import { useState, useRef } from "react";
import { expenseCategories, incomeCategories } from "../../data/category.js";
import { NumericFormat } from "react-number-format";
import {
  X,
  BanknoteArrowDown,
  BanknoteArrowUp,
} from "lucide-react";
import './TransactionPage.css'
 
export function TransactionForm({ dialogRef, addTransaction, acc }) {
  const [typeToggle, setTypeToggle] = useState(true);
  const [transaction, setTransaction] = useState({
    type: "expense",
    amount: "",
    note: "",
    category: "food-&-drink",
  });
  const inputRef = useRef(null);

  const closeGoalForm = () => {
    dialogRef.current.close();
  }

  const handleTypeChange = (boolean) => {
    const changed = !boolean;

    setTypeToggle(changed);
    setTransaction((cur) => ({
      ...cur,
      type: changed ? "expense" : "income",
      category: changed ? "food-&-drink" : "salary",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!transaction.amount) {
      inputRef.current.focus();
      return;
    }
    
    addTransaction(transaction);
    setTransaction((cur) => ({ ...cur, amount: "", note: "" }));
    inputRef.current.focus();
  };

  return (
    <dialog ref={dialogRef}>
      <form method="dialog" onSubmit={handleSubmit}>
        <div className="form-header">
          <p>Add Transaction</p>
          <button type="button" onClick={closeGoalForm}>
            <X />
          </button>
        </div>

        <div>
          <div className="icon-selector tran-type-selector">
            <div className="class">
              <label htmlFor="expense">
                <BanknoteArrowDown />
                <input
                  id="expense"
                  type="radio"
                  name="tran-type-pick"
                  defaultChecked
                  onChange={() => handleTypeChange(false)}
                />
              </label>
              <label htmlFor="expense">Expense</label>
            </div>
            <div className="class">
              <label htmlFor="income">
                <BanknoteArrowUp />
                <input
                  id="income"
                  type="radio"
                  name="tran-type-pick"
                  onChange={() => handleTypeChange(true)}
                />
              </label>
              <label htmlFor="income">Income</label>
            </div>
          </div>
        </div>

        <div className="input-container">
          <div className="name-input">
            <div className="select-input">
              <p>Category</p>
              <select
                id="category"
                value={transaction.category}
                onChange={(e) => {
                  setTransaction((cur) => ({
                    ...cur,
                    category: e.target.value,
                  }));
                }}
              >
                {typeToggle
                  ? expenseCategories.map((category) => {
                      return (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      );
                    })
                  : incomeCategories.map((category) => {
                      return (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      );
                    })}
              </select>
            </div>

            <div className="text-input">
              <p>Amount</p>
              <NumericFormat
                getInputRef={inputRef}
                id="amount"
                thousandSeparator=","
                decimalScale={2}
                allowNegative={false}
                autoComplete="off"
                placeholder={`${acc?.currency || ""}0.00`}
                isAllowed={(v) => v.value.length <= 13}
                value={transaction.amount}
                onValueChange={(e) => {
                  setTransaction((cur) => ({
                    ...cur,
                    amount: e.floatValue ?? "",
                  }));
                }}
              />
              
            </div>
          </div>
        </div>

        <div className="input-container">
          <div className="text-input">
            <p>Note</p>
            <input
              id="note"
              type="text"
              maxlength="24"
              placeholder="Note something?"
              value={transaction.note}
              onChange={(e) => {
                setTransaction((cur) => ({
                  ...cur,
                  note: e.target.value,
                }));
              }}
              autoComplete="off"
            />
          </div>
        </div>

        <button className="submit-form-btn" type="submit">
          Add
        </button>
      </form>
    </dialog>
  );
}
