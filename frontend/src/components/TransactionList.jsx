import { NotebookPen, SquarePen } from "lucide-react";
import { money, idToName } from "../utils/format";
import { getIcon, categoryIcons } from "../assets/Icons";
import { getColor } from "../utils/get";
import { useRef, useState } from "react";
import { TransactionEdit } from "../pages/transaction/TransactionEdit";
import "./TransactionList.css";

export function TransactionList({
  acc,
  transactions,
  isEditing,
  updateTran,
  deleteTran
}) {
  const [selectedTran, setSelectedTran] = useState(null);

  const dialogRef = useRef(null);

  const accTrans = [...transactions].filter(
    (trans) => trans.accountId === acc.id,
  );

  return (
    <>
      <ul className="list">
        {accTrans.length > 0 ? (
          accTrans.map((trans) => {
            return (
              <li key={trans.id}>
                <div className="list-detail">
                  <div className="category">
                    {getIcon(
                      trans.category,
                      categoryIcons,
                      getColor(trans.type, trans.category),
                    )}
                    <p>{idToName(trans.category)}</p>
                  </div>

                  {trans.note && (
                    <div className="note trans-note">
                      <NotebookPen />
                      <p>{trans.note}</p>
                    </div>
                  )}
                </div>

                <div className="list-amount">
                  {/* <div className="note use-account">
                    {getIcon(getAccountById(trans.accountId).icon, accountIcons)}
                    <p>{getAccountById(trans.accountId).name}</p>
                  </div> */}

                  <p
                    style={{
                      color: trans.type === "income" ? "#77ad77" : "#be8080",
                    }}
                    className="transaction"
                  >
                    {trans.type === "income" ? "+" : "-"}
                    <span className="acc-currency">{acc.currency}</span>
                    {money(trans.amount)}
                  </p>

                  {isEditing && (
                    <button className="edit-btn" onClick={() => (
                      setSelectedTran(trans)
                    )}>
                      <SquarePen />
                    </button>
                  )}
                </div>
              </li>
            );
          })
        ) : (
          <div className="no-account">Nothing here...🥲</div>
        )}
      </ul>

      <TransactionEdit
        selectedTran={selectedTran}
        updateTran={updateTran}
        deleteTran={deleteTran}
        dialogRef={dialogRef}
        acc={acc}
        onClose={() => setSelectedTran(null)}
      />
    </>
  );
}
