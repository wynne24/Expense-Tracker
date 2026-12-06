import { SquarePen, Rocket, Star, Swords } from 'lucide-react'
import { money } from '../../utils/format';
import { sum } from '../../utils/get';
import './ProfilePage.css'

export function ProfilePage({ acc, accTotals, transactions, goals }) {
  const networth = sum(accTotals.map((acc) => acc.curBalance));

  const income = [...transactions].filter((tran) => tran.type === 'income');
  const expense = [...transactions].filter((tran) => tran.type === 'expense');

  const completed = [...goals].filter((g) => g.status === 'complete');
  const failed = [...goals].filter((g) => g.status === 'fail');
  const hard = completed.filter((g) => g.challenge === 'hard');
  const normal = completed.filter((g) => g.challenge === 'normal');
  const easy = completed.filter((g) => g.challenge === 'easy');

  return (
    <>
    <title>Profile</title>

    <main>
      <div className="page-title">
        <h1>Profile</h1>
        <p>Hi! Natchanon, You're looking pretty good today! 😍</p>
      </div>
      
      <div className="container profile-container">
        <div className='flex-box display-profile'>
          <div className='pic-frame'>
            <img />
          </div>
          <div className='flex-box-col user-info'>
            <div>
              <div className='flex-box name'>
                <p>Natchanon Srisombundit</p>
                <SquarePen />
              </div>

              <div className='flex-box sub-name'>
                <Star />
                <p className='sub-name'>Nongwin the Money Catcher!💸</p>
              </div>
            </div>

            <div>
              <p className='title'>Total Net Worth</p>
              <p className='amount'>{acc.currency}{money(networth)}</p>
            </div>

            <div className='profile-chall'>
              <div className='flex-box title'>
                <Swords />
                <p>Archived Challenge</p>
              </div>
              <span className='flex-box challs'>
                <p className='chall' style={{backgroundColor: '#f75555'}}>Hard | {hard.length}</p>
                <p className='chall' style={{backgroundColor: '#df9a46'}}>Normal | {normal.length}</p>
                <p className='chall' style={{backgroundColor: '#72c060'}}>Easy | {easy.length}</p>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className='container'>
        <div className='flex-box-col records'>
          <div className='flex-box'>
            <Rocket />
            <p className='title'>Activity Records</p>
          </div>

          <div className='flex-box-col info'>
            <div className='flex-box list'>
              <p>Accounts</p>
              <span className='flex-box num'>
                <p style={{color: 'var(--list-line)'}}>|</p>
                <p>{accTotals.length}</p>
              </span>
            </div>

            <div>
              <div className='flex-box list'>
                <p>Transactions</p>
                <span className='flex-box num'>
                  <p style={{color: 'var(--list-line)'}}>|</p>
                  <p>{transactions.length}</p>
                </span>
              </div>
              <div className='sub-info'>
                <div className='flex-box list'>
                  <p style={{color: 'var(--up)'}}>Income </p>
                  <span className='flex-box num'>
                    <p></p>
                    <p style={{color: 'var(--up)'}}>{income.length}</p>
                  </span>
                </div>

                <div className='flex-box list'>
                  <p style={{color: 'var(--down)'}}>Expense </p>
                  <span className='flex-box num'>
                    <p></p>
                    <p style={{color: 'var(--down)'}}>{expense.length}</p>
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className='flex-box list'>
                <p>Goals</p>
                <span className='flex-box num'>
                  <p style={{color: 'var(--list-line)'}}>|</p>
                  <p>{goals.length}</p>
                </span>
              </div>
              <div className='sub-info'>
                <div className='flex-box list'>
                  <p style={{color: 'var(--up)'}}>Completed </p>
                  <span className='flex-box num'>
                    <p></p>
                    <p style={{color: 'var(--up)'}}>{completed.length}</p>
                  </span>
                </div>

                <div className='flex-box list'>
                  <p style={{color: 'var(--down)'}}>Failed </p>
                  <span className='flex-box num'>
                    <p></p>
                    <p style={{color: 'var(--down)'}}>{failed.length}</p>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <p style={{fontSize: '12px', color: 'var(--text-disabled'}}>
        piggy's trick! try to use bank account for transactions to prevent 
        physical money loss and easy to track your transactions.🤯
      </p>
        
    </main>
    </>
  );
}