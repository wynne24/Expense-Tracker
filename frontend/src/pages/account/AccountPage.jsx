import './AccountPage.css'
import { AccountForm } from './AccountForm'
import { AccountCard } from './AccountCard'
import { AccountHistory } from './AccountHistory'
import { Plus } from 'lucide-react'
import { useRef, useEffect } from 'react'
import { save } from '../../utils/localStorage'

export function AccountPage({ addAccount, changeCurrentAccount, accounts }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    save('accounts', accounts);
  }, [accounts]);

  const addAccountForm = () => {
    dialogRef.current.showModal();
  }

  return (
    <>
      <title>Accounts</title>

      <main>
        <div className="account-page-header">
          <div className="page-title">
            <h1>Accounts</h1>
            <p>Wow! so richhh, can I have some of your's? 🤑</p>
            {/* <p>How much did you get today huh? 🤔</p> */}
          </div>

          <button className="add-account" onClick={addAccountForm}>
            <Plus />
          </button>
        </div>

        <AccountForm dialogRef={dialogRef} addAccount={addAccount} />

        <AccountCard accounts={accounts} changeCurrentAccount={changeCurrentAccount} />

        <AccountHistory accounts={accounts} />
      </main>
    </>
  );
}