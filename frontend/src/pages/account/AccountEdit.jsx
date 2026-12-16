import "./AccountForm.css";
import { X, Trash, SquarePen } from "lucide-react";
import { getIcon, accountIcons } from "../../assets/Icons";
import { AccountEditForm } from "./AccountEditForm";
import { ConfirmForm } from "../../components/ConfirmForm"
import { useRef, useState } from "react";
import "./AccountEdit.css";

export function AccountEdit({ listRef, accounts, listAccountForm, updateAcc, deleteAcc }) {
  const [selectedAcc, setSelectedAcc] = useState(null);

  const editRef = useRef(null);
  const cfRef = useRef(null);

  const closeEditForm = () => {
    listRef.current.close();
  };

  const editAccount = (acc) => {
    setSelectedAcc(acc);
    closeEditForm();
    editRef.current.showModal();
  };

  const deleteAccount = (acc) => {
    setSelectedAcc(acc);
    closeEditForm();
    cfRef.current.showModal();
  };

  const cancelDelete = () => {
    cfRef.current.close();
    setSelectedAcc(null);
    listAccountForm();
  };

  const confirmDelete = () => {
    if (!selectedAcc) return;

    deleteAcc(selectedAcc.id);
    cancelDelete();
  };

  return (
    <>
      <dialog ref={listRef}>
        <form method="dialog">
          <div className="form-header">
            <p>Account Manager</p>
            <button type="button" onClick={closeEditForm}>
              <X />
            </button>
          </div>

          {accounts.length > 0 ? accounts.map((acc) => {
            return (
              <div className="edit-list" key={acc.id}>
                <div className="flex-box">
                  {getIcon(acc.icon, accountIcons)}
                  <p style={{ fontWeight: "600" }}>{acc.name}</p>
                </div>

                <div className="flex-box edit-btn-box">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editAccount(acc)}
                  >
                    <SquarePen />
                  </button>
                  <button 
                    type="button" 
                    className="edit-btn trash" 
                    onClick={() => deleteAccount(acc)}
                  >
                    <Trash />
                  </button>
                </div>
              </div>
            );
          }) : <p>No account yet...</p>}
        </form>
      </dialog>

      <AccountEditForm
        editRef={editRef}
        listAccountForm={listAccountForm}
        selectedAcc={selectedAcc}
        updateAcc={updateAcc}
      />

      <ConfirmForm 
        cfRef={cfRef} 
        yes={confirmDelete}
        no={cancelDelete}
        text={`Delete "${selectedAcc?.name}"? Its trasactions and account-specific goals will also be deleted.`}
      />
    </>
  );
}
