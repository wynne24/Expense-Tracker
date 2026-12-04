import { useState, useRef } from "react";
import { numberInput } from "../../utils/strict.js";
import { expenseCategories, incomeCategories } from "../../data/category.js";
import {
  X,
  Plus,
  BanknoteArrowDown,
  BanknoteArrowUp,
} from "lucide-react";
import './TransactionPage.jsx'
 
export function TransactionForm({ dialogRef, addTransaction }) {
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

  const handleTypeChange = () => {
    const changed = !typeToggle;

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

        <div className="input-container">
          <button
            style={{
              backgroundColor: typeToggle ? "#f75555" : "#72c060",
            }}
            className="trans-type"
            onClick={handleTypeChange}
            type="button"
          >
            {typeToggle ? <BanknoteArrowDown /> : <BanknoteArrowUp />}
          </button>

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

        <div className="input-container">
          <input
            ref={inputRef}
            id="amount"
            type="number"
            placeholder="Amount"
            value={transaction.amount}
            onKeyDown={numberInput}
            onChange={(e) => {
              setTransaction((cur) => ({
                ...cur,
                amount: Math.abs(parseFloat(e.target.value)),
              }));
            }}
            autoComplete="off"
          />

          <input
            id="note"
            type="text"
            placeholder="Note"
            value={transaction.note}
            onChange={(e) => {
              setTransaction((cur) => ({
                ...cur,
                note: e.target.value,
              }));
            }}
            autoComplete="off"
          />

          <button className="add-plus" type="submit">
            <Plus />
          </button>
        </div>
      </form>
    </dialog>
  );
}
