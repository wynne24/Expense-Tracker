import { Swords, Trophy, CircleX, BadgeCheck, BadgeX } from 'lucide-react'
import { GoalChart } from './GoalChart'
import './GoalDetail.css'

// Goal Lists: show goal badges, so user can choose which goal they want to complete
// like in weather app: show progress bar and tells % with account icon and name
// and due date if the user set it.

export function GoalDetail() {
  return (
    <div className="goal-details-container">
      <div className="list-container goal-list-container">
        <div className="active-goal">
          <div className="active-goal-header list-header">
            <p>2 On going goals</p>
          </div>

          <button className="goal-card">
            <div className="top-row">
              <div className="left">
                <p className="name">Beat Elon Musk</p>
                <p className="level">Hard</p>
              </div>
              <div className="right">
                <p>4D left!</p>
                <Swords />
              </div>
            </div>

            <div className="bottom-row">
              <div className="progress-track">
                <div className="progress" style={{width: `15%`}}></div>
              </div>
              <p>15%</p>
            </div>
          </button>
        </div>
      </div>

      <div className="list-container">
        <div className="goal-history">
          <div className="goal-history-header list-header">
            <select className="filter">
              <option>All</option>
              <option>Completed</option>
              <option>Failed</option>
            </select>

            <div className="score">
              <Trophy />
              <p className='completed'>3</p>

              <CircleX />
              <p className='failed'>1</p>
            </div>
          </div>

          <div className='goal-history-card'>
            <div className='icon'>
              <BadgeCheck />
              {/* <BadgeX /> */}
            </div>

            <div className='details'>
              <div className='top'>
                <span>Completed!</span>
                <span className='date'>Nov 18, 26</span>
              </div>
              <p>Earn more than $30</p>
            </div>
          </div>

          <div className='goal-history-card fail'>
            <div className='icon'>
              {/* <BadgeCheck /> */}
              <BadgeX />
            </div>

            <div className='details'>
              <div className='top'>
                <span>Completed!</span>
                <span className='date'>Nov 18, 26</span>
              </div>
              <p>Save more than $20</p>
            </div>
          </div>
        </div>
      </div>

      <GoalChart />
      
    </div>
  );
}