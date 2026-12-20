import { useRef, useState } from "react";
import { NumericFormat } from "react-number-format";
import { expenseCategories, incomeCategories } from "../../data/category.js";
import {
  Plus,
  BanknoteArrowDown,
  BanknoteArrowUp,
} from "lucide-react";

export function TransactionInput({ addTransaction }) {
  const [typeToggle, setTypeToggle] = useState(true);
  const [transaction, setTransaction] = useState({
    type: "expense",
    amount: "",
    note: "",
    category: "food-&-drink",
  });
  const inputRef = useRef(null);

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
    <div className="trans-input-container">
      <form className="add-trans" onSubmit={handleSubmit}>
        <div className="input-box">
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

        <div className="input-box">
          <NumericFormat
            getInputRef={inputRef}
            id="amount"
            thousandSeparator=","
            decimalScale={2}
            allowNegative={false}
            isAllowed={(v) => v.value.length <= 13}
            autoComplete="off"
            placeholder="Amount"
            value={transaction.amount}
            onValueChange={(e) => {
              setTransaction((cur) => ({
                ...cur,
                amount: e.floatValue ?? "",
              }));
            }}
          />

          <input
            id="note"
            type="text"
            placeholder="Note"
            maxlength="24"
            value={transaction.note}
            onChange={(e) => {
              setTransaction((cur) => ({
                ...cur,
                note: e.target.value,
              }));
            }}
            autoComplete="off"
          />

          <button className="add-plus trans-add-plus" type="submit">
            <Plus />
          </button>
        </div>
      </form>
    </div>
  );
}