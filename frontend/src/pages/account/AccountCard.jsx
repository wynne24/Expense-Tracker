import { PiggyBank } from 'lucide-react';
import { money, idToName } from '../../utils/format'
import { CurrentAccount } from '../../components/CurrentAccount'
import { getIcon, accountIcons } from '../../assets/Icons'
import './AccountCard.css'

export function AccountCard({ accounts, changeCurAccount, curAccountIndex }) {

  return (
    <div className="account-container"> 
      <CurrentAccount accounts={accounts} curAccountIndex={curAccountIndex} />
            
      <div className="account-box">
        {accounts.length > 1 ? accounts.map((account, i) => {
          if (i === curAccountIndex) return null;
          
          return (
            <button 
              key={account.id} 
              className="account-card-sub"
              onClick={() => changeCurAccount(i)}>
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
              </div>

              <p className="account-balance">{account.currency}{money(account.initialBalance + account.income - account.expense)}</p>
              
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

              <div className="acc-desciption">{account.description}</div>
            </button>
          );
          
        }) : 
        <div className="no-account">
          <p>Oink!</p>
          <PiggyBank />
        </div>}
      </div>
    </div>
  );
}