import { money, idToName } from "../utils/format";
import { getIcon, accountIcons } from "../assets/Icons";
import "./CurrentAccount.css";

export function CurrentAccount({ accTotals, curAccountIndex }) {
  const acc = accTotals[curAccountIndex];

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
            <span className="acc-currency">
              {acc.curBalance > 0 || "-"}
              {acc.currency}
            </span>
            {money(Math.abs(acc.curBalance) || 0)}
          </p>

          <div className="account-total">
            <div className="account-total-income">
              <p className="text-main">INCOME</p>
              <p>
                +<span className="acc-currency">{acc.currency}</span>
                {money(acc.income)}
              </p>
            </div>

            <div className="account-total-expense">
              <p className="text-main">EXPENSE</p>
              <p>
                -<span className="acc-currency">{acc.currency}</span>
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
