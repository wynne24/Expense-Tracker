import { useState, useRef, useEffect } from "react";
import { expenseCategories, incomeCategories } from "../../data/category.js";
import { NumericFormat } from "react-number-format";
import { X, BanknoteArrowDown, BanknoteArrowUp } from "lucide-react";
import { ConfirmForm } from "../../components/ConfirmForm.jsx";
import "./TransactionPage.css"

export function TransactionEdit({
  dialogRef,
  selectedTran,
  updateTran,
  deleteTran,
  acc,
  onClose,
}) {
  const [transaction, setTransaction] = useState(null);

  const inputRef = useRef(null);
  const cfRef = useRef(null);

  useEffect(() => {
    if (!selectedTran) {
      setTransaction(null);
      return;
    }

    setTransaction({ ...selectedTran });
    dialogRef.current?.showModal();
  }, [selectedTran, dialogRef]);

  const closeForm = () => {
    dialogRef.current.close();
  };

  const handleTypeChange = (type) => {
    setTransaction((cur) => ({
      ...cur,
      type,
      category: type === "expense" ? "food-&-drink" : "salary",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!transaction.amount) {
      inputRef.current.focus();
      return;
    }

    updateTran(transaction);
    closeForm();
  };

  const handleDelete = () => {
    cfRef.current?.showModal();
  };
  
  const cancelDelete = () => {
    cfRef.current?.close();
  };

  const confirmDelete = () => {
    if (!transaction) return;

    deleteTran(transaction.id);
    cancelDelete();
    closeForm();
  };

  const isExpense = transaction?.type === "expense";

  return (
    <>
    <dialog ref={dialogRef} onClose={onClose}>
      {transaction && (
        <form method="dialog" onSubmit={handleSubmit}>
          <div className="form-header">
            <p>Edit Transaction</p>
            <button type="button" onClick={closeForm}>
              <X />
            </button>
          </div>

          <div className="icon-selector tran-type-selector">
            <div className="class">
              <label htmlFor="edit-expense">
                <BanknoteArrowDown />
                <input
                  id="edit-expense"
                  type="radio"
                  name="tran-type-edit"
                  checked={isExpense}
                  onChange={() => handleTypeChange("expense")}
                />
              </label>
              <label htmlFor="edit-expense">Expense</label>
            </div>
            <div className="class">
              <label htmlFor="edit-income">
                <BanknoteArrowUp />
                <input
                  id="edit-income"
                  type="radio"
                  name="tran-type-edit"
                  checked={!isExpense}
                  onChange={() => handleTypeChange("income")}
                />
              </label>
              <label htmlFor="edit-income">Income</label>
            </div>
          </div>

          <div className="input-container" style={{ alignItems: "normal"}}>
            <div className="name-input">
              <div className="select-input" style={{ alignItems: "normal"}}>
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
                  {(isExpense ? expenseCategories : incomeCategories).map(
                    (category) => {
                      return (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      );
                    },
                  )}
                </select>
              </div>

              <div className="text-input" style={{ alignItems: "normal"}}>
                <p>Amount</p>
                <NumericFormat
                  getInputRef={inputRef}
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

          <div className="input-container" style={{ alignItems: "normal"}}>
            <div className="text-input" style={{ alignItems: "normal"}}>
              <p>Note</p>
              <input
                type="text"
                maxLength="24"
                placeholder="Note something?"
                value={transaction.note ?? ""}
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

          <div className="btns-container" style={{justifyContent: "end", gap: "10px"}}>
            <button className="submit-form-btn" type="submit">
              Save
            </button>
            <button
            style={{background: "var(--gradient-red)"}}
              className="submit-form-btn"
              type="button"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </form>
      )}
    </dialog>

    <ConfirmForm 
      cfRef={cfRef} 
      yes={confirmDelete}
      no={cancelDelete}
      text={`Delete this transaction?`}
    />
    </>
  );
}
