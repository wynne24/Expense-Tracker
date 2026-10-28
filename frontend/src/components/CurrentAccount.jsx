import { money, idToName } from "../utils/format";
import { getIcon, accountIcons } from "../assets/Icons";
import "./CurrentAccount.css";

export function CurrentAccount({ accounts, curAccountIndex }) {
  const acc = accounts[curAccountIndex];

  return (
    <div className="current-account">
      {acc ? (
        <div key={acc.id} className="account-card">
          <div className="account-header">
            <div className="header-left-sec">
              <div>
                {getIcon(acc.icon, accountIcons)}
                <p className="account-name">{acc.name}</p>
              </div>
              <div>
                <p className="text-main">Account type -</p>
                <p>{idToName(acc.type)}</p>
              </div>
            </div>

            <span>Current</span>
          </div>

          <p className="account-balance">
            {acc.currency}
            {money(acc.initialBalance + acc.income - acc.expense)}
          </p>

          <div className="account-total">
            <div className="account-total-income">
              <p className="text-main">INCOME</p>
              <p>
                +{acc.currency}
                {money(acc.income)}
              </p>
            </div>

            <div className="account-total-expense">
              <p className="text-main">EXPENSE</p>
              <p>
                -{acc.currency}
                {money(acc.expense)}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-account">Create some account!</div>
      )}
    </div>
  );
}
