import { SquarePen, Rocket, Star, Swords } from 'lucide-react'
import avatars from '../../data/avatars.js'
import { useRef, useState } from 'react';
import { money } from '../../utils/format';
import { sum } from '../../utils/get';
import { AvatarSelector } from './AvatarSelector.jsx';
import './ProfilePage.css'

export function ProfilePage({ acc, accTotals, transactions, goals, profile, setProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);

  const dialogRef = useRef(null);

  const networth = sum(accTotals.map((acc) => acc.curBalance));

  const income = [...transactions].filter((tran) => tran.type === 'income');
  const expense = [...transactions].filter((tran) => tran.type === 'expense');

  const 
    completed = [...goals].filter((g) => g.status === 'complete'),
    failed = [...goals].filter((g) => g.status === 'fail');

  const completedChalls = goals.filter(g => (
    g.status === "complete" && 
    g.challengeCompleted && 
    g.challenge !== 'none'
  ));

  const
    hard = completedChalls.filter((g) => g.challenge === 'hard'),
    medium = completedChalls.filter((g) => g.challenge === 'medium'),
    easy = completedChalls.filter((g) => g.challenge === 'easy');

  const selectedAvatar = avatars.find((avatar) => avatar.id === profile.avatar) ?? avatars[0];

  const avatarSelectorForm = () => {
    dialogRef.current.showModal();
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();

    const name = draftName.trim();
    if (!name) return;

    setProfile((cur) => ({...cur, name }));
    setIsEditing(false);
  }

  return (
    <>
    <title>Profile</title>

    <main className='profile-page'>
      <div className="page-title">
        <h1>Profile</h1>
        <p>Hi! {profile.name}, You're looking pretty good today! 😍</p>
      </div>

      <AvatarSelector dialogRef={dialogRef} profile={profile} setProfile={setProfile} />
      
      <div className="list-container">
        <div className="container profile-container">
          <div className='flex-box display-profile'>
            <div className='pic-frame'>
              <img src={selectedAvatar.src} />
              <button className='edit-pic' onClick={avatarSelectorForm}>
                <SquarePen />
              </button>
            </div>
            <div className='flex-box-col user-info'>
              <div>
                {isEditing ? (
                  <form className="editing-name" onSubmit={handleNameSubmit}>
                    <input 
                      className='edit-input'
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      maxLength="20"
                      required
                      autoFocus
                    />
                    
                    <button className="edit-btn" type="submit">Save</button>
                    <button className="edit-btn" type="button" onClick={() => {
                      setDraftName(profile.name);
                      setIsEditing(false);
                    }}>
                      Cancel
                    </button>
                  </form>
                  ) : (
                    <div className='flex-box name'>
                    <p>{profile.name}</p>
                    <button className="edit-btn" onClick={() => {
                      setDraftName(profile.name);
                      setIsEditing(true);
                    }}>
                      <SquarePen />
                    </button>
                  </div>
                  )
                }


                <div className='flex-box sub-name'>
                  <Star />
                  <p className='sub-name'>{`"${profile.name}"`} {networth > 0 ? "the Money Catcher!💸" : "the Homeless🥲"}</p>
                </div>
              </div>

              <div>
                <p className='title'>Total Net Worth</p>
                <p className='amount'>{networth >= 0 || "-"}{acc?.currency}{money(Math.abs(networth))}</p>
              </div>

              <div className='profile-chall'>
                <div className='flex-box title'>
                  <Swords />
                  <p>Archived Challenge</p>
                </div>
                <span className='flex-box challs'>
                  <p className='chall' style={{backgroundColor: '#f75555'}}>Hard | {hard.length}</p>
                  <p className='chall' style={{backgroundColor: '#df9a46'}}>Medium | {medium.length}</p>
                  <p className='chall' style={{backgroundColor: '#72c060'}}>Easy | {easy.length}</p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className='list-container'>
        <div className='container profile-container'>
          <div className='flex-box-col records'>
            <div className='flex-box records-header'>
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
      </div>
      
      <p style={{fontSize: '0.75rem', color: 'var(--text-disabled'}}>
        💡Piggy's tips! try to use bank account for transactions to prevent 
        physical money loss also it's easy to track your transactions.🤯
      </p>
        
    </main>
    </>
  );
}