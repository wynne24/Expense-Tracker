import { idToName } from "../utils/formatName";
import { money } from "../utils/formatMoney";
import { getIcon, accountIcons } from "../assets/Icons";
import './CurrentAccount.css'

export function CurrentAccount({ accounts }) {

  return (
    <div className="current-account">
      {accounts.length > 0 ? accounts.map((account) => {
        if (account.current === true)
          return (
            <div key={account.id} className="account-card">
              <div className="account-header">
                <div className="header-left-sec">
                  <div>
                    {getIcon(account.icon, accountIcons)}
                    <p className="account-name">{account.name}</p>
                  </div>
                  <div>
                    <p className="text-main">Account type -</p>
                    <p>{idToName(account.type)}</p>
                  </div>
                </div>

                <span>Current</span>
              </div>

              <p className="account-balance">{account.currency}{money(account.income - account.expense)}</p>

              <div className="account-total">
                <div className="account-total-income">
                  <p className="text-main">INCOME</p>
                  <p>+{account.currency}{money(account.income)}</p>
                </div>

                <div className="account-total-expense">
                  <p className="text-main">EXPENSE</p>
                  <p>-{account.currency}{money(account.expense)}</p>
                </div>
              </div>
            </div>
          );
      }) : <div className="no-account">Create some account!</div>}
    </div>
  );
}