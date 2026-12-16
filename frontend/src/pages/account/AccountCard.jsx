import { PiggyBank } from 'lucide-react';
import { money, idToName } from '../../utils/format'
import { CurrentAccount } from '../../components/CurrentAccount'
import { getIcon, accountIcons } from '../../assets/Icons'
import './AccountCard.css'

export function AccountCard({ setCurAccountIndex, curAccountIndex, accTotals }) {

  return (
    <div className="account-container"> 
      <CurrentAccount curAccountIndex={curAccountIndex} accTotals={accTotals} />
            
      <div className="account-box">
        {accTotals.length > 1 ? accTotals.map((account, i) => {
          if (i === curAccountIndex) return null;
          
          return (
            <button 
              key={account.id} 
              className="account-card-sub"
              onClick={() => setCurAccountIndex(i)}>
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

              <p className="account-balance">
                {account.curBalance < 0 && "-"}
                <span className="acc-currency">{account.currency}</span>
                {money(Math.abs(account.curBalance) || 0)}
              </p>
              
              <div className="account-total">
                <div className="account-total-income">
                  <p className="text-main">INCOME</p>
                  <p>+<span className="acc-currency">{account.currency}</span>{money(account.income)}</p>
                </div>

                <div className="account-total-expense">
                  <p className="text-main">EXPENSE</p>
                  <p>-<span className="acc-currency">{account.currency}</span>{money(account.expense)}</p>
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