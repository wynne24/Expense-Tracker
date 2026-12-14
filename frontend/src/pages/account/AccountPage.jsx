import "./AccountPage.css";
import { AccountForm } from "./AccountForm";
import { AccountCard } from "./AccountCard";
import { AccountHistory } from "./AccountHistory";
import { Plus } from "lucide-react";
import { useRef } from "react";

export function AccountPage({
  addAccount,
  setCurAccountIndex,
  accounts,
  accountTrans,
  curAccountIndex,
  accTotals
}) {

  const dialogRef = useRef(null);

  const addAccountForm = () => {
    dialogRef.current.showModal();
  };

  return (
    <>
      <title>Accounts</title>

      <main className="account-page">
        <div className="page-header">
          <div className="page-title">
            <h1>Accounts</h1>
            <p>Wow! so richhh, can I have some of your's? 🤑</p>
            {/* <p>How much did you get today huh? 🤔</p> */}
          </div>

          <button className="add-plus" onClick={addAccountForm}>
            <Plus />
          </button>
        </div>

        <AccountForm dialogRef={dialogRef} addAccount={addAccount} />

        <AccountCard
          accounts={accounts}
          setCurAccountIndex={setCurAccountIndex}
          curAccountIndex={curAccountIndex}
          accTotals={accTotals}
        />

        {accounts.length > 0 ? <AccountHistory
          accounts={accounts}
          transactions={accountTrans}
          curAccountIndex={curAccountIndex}
          accTotals={accTotals}
        />
        : ''}
      </main>
    </>
  );
}
