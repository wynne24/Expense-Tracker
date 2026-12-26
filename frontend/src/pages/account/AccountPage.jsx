import "./AccountPage.css";
import { AccountForm } from "./AccountForm";
import { AccountCard } from "./AccountCard";
import { AccountHistory } from "./AccountHistory";
import { Plus, SquarePen } from "lucide-react";
import { useRef, useState } from "react";
import { AccountEdit } from "./AccountEdit";
import { AccountEditForm } from "./AccountEditForm";

export function AccountPage({
  addAccount,
  setCurAccountIndex,
  accounts,
  accountTrans,
  curAccountIndex,
  accTotals,
  updateAcc,
  deleteAcc
}) {
  const dialogRef = useRef(null);
  const listRef = useRef(null);

  const addAccountForm = () => {
    dialogRef.current.showModal();
  };
  const listAccountForm = () => {
    listRef.current.showModal();
  };

  return (
    <>
      <title>Accounts</title>

      <main className="account-page">
        <div className="page-header">
          <div className="page-title">
            <h1>Accounts</h1>
            <p>Creates clear boundaries for each specific purpose. 🏦</p>
            {/* <p>How much did you get today huh? 🤔</p> */}
          </div>

          <div className="btns-container">
            <button className="add-plus" onClick={listAccountForm}>
              <SquarePen />
            </button>

            <button className="add-plus" onClick={addAccountForm}>
              <Plus />
            </button>
          </div>
        </div>

        <AccountEdit
          listRef={listRef}
          accounts={accounts}
          listAccountForm={listAccountForm}
          updateAcc={updateAcc}
          deleteAcc={deleteAcc}
        />

        <AccountForm dialogRef={dialogRef} addAccount={addAccount} accounts={accounts} />

        <AccountCard
          accounts={accounts}
          setCurAccountIndex={setCurAccountIndex}
          curAccountIndex={curAccountIndex}
          accTotals={accTotals}
        />

        {accounts.length > 0 ? (
          <AccountHistory
            accounts={accounts}
            transactions={accountTrans}
            curAccountIndex={curAccountIndex}
            accTotals={accTotals}
          />
        ) : (
          ""
        )}
      </main>
    </>
  );
}
