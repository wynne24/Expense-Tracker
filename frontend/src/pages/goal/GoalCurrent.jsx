import {
  Flag,
  PiggyBank,
  AlarmClock,
  Goal,
  CalendarDays,
  Banknote,
  Skull,
} from "lucide-react";
import { getIcon, classIcons } from '../../assets/Icons.jsx'
import { getDaysLeft, getPercent } from '../../utils/get.js';
import { idToName, money } from '../../utils/format.js';
import { getGoalChall } from '../../data/challenge.js'
import { Fragment } from "react";
import './GoalCurrent.css'
import dayjs from 'dayjs'

export function GoalCurrent({ goals, curGoalId, accounts }) {
  const goal = goals.find(g => g.id === curGoalId);

  const handleDueDateColor = (num) => {
    if (num < 31) return '#d1b352';
    if (num < 8) return '#be8080';
    return;
  }

  const getAccName = (id) => {
    if (id === 'all') return;
    return accounts.find(acc => acc.id === id).name;
  }

  const getAccCurrency = (id) => {
    if (id === 'all') return;
    return accounts.find(acc => acc.id === id).currency;
  }

  return (

      <div className="cur-goal-container">
        {goal && goal?.status === 'active' ?
          <div className="cur-goal">
            <div className="cur-goal-top">
              <div className="top-sec">
                <p className="name">{goal.name}</p>
                <div>
                  {goal.status === 'active' &&
                    <Fragment>
                      {goal.dueDate && <AlarmClock />}
                      <p style={{color: handleDueDateColor(goal.dueDate)}}>
                        {goal.dueDate && `${getDaysLeft(goal.dueDate)} Days left!`}
                      </p>
                    </Fragment>
                  }
                  {goal.status === 'complete' && <p style={{color: '#77ad77'}}>Completed!</p>}
                  {goal.status === 'fail' && <p style={{color: '#be8080'}}>Failed!</p>}
                </div>
              </div>

              <div className="bot-sec">
                <span className="challenge sub-text">
                  Challenge: {getGoalChall(goal.class, goal.challenge)}
                </span>
                <span className="sub-text">{getAccName(goal.affectedBy) || "All"}</span>
              </div>
            </div>

            <div className="cur-goal-bottom">
              <div className="progress-wrapper">
                <div className="progress-race">
                  <div className="piggy-track" style={{ width: `${goal.progress}%` }}>
                    <PiggyBank />
                  </div>

                  {goal.class === 'planner' && 
                    <div className="piggy-track skull" style={{ width: `${getPercent(goal.saved, Number(goal.saveTarget))}%` }}>
                      <Skull />
                    </div>
                  }
                </div>
                
                <div className="progress-track">
                  <div className={goal.class === 'saver' ? "progress progress-red" : "progress"} 
                    style={{ width: `${goal.progress}%`}}>
                  </div>

                  {goal.class === 'planner' && 
                    <div 
                      className="progress progress-red" 
                      style={{width: `${getPercent(goal.saved, Number(goal.saveTarget))}%`}}>
                    </div>
                  }

                  {/* Progress Mark */}
                  <div className="tick" style={{ left: "20%" }}></div>
                  <div className="tick" style={{ left: "40%" }}></div>
                  <div className="tick" style={{ left: "60%" }}></div>
                  <div className="tick" style={{ left: "80%" }}></div>
                </div>

                <div className="progress-marker">
                  {/* <p style={{ left: "0%", transform: "translateX(0%)" }}>Start</p> */}
                  <p style={{ left: "20%" }}>20%</p>
                  <p style={{ left: "40%" }}>40%</p>
                  <p style={{ left: "60%" }}>60%</p>
                  <p style={{ left: "80%" }}>80%</p>
                </div>
              </div>

              <div className="end-point">
                {goal.class === 'saver' ? 
                  <div className="skull"><Skull /></div> : <Flag />
                }
                <p>{goal.progress}%</p>
              </div>
            </div>
          </div>
        : <div className="no-account">Select a goal to work on it...😎</div>
        }

        {goal?.status === 'active' &&
          <div className="cur-goal-right">
            <div className="class">
              <div className={goal.class}>
                {getIcon(goal.class, classIcons)}
              </div>
              <p>{idToName(goal.class)}</p>
            </div>

            <div className="target">
              <Goal />
              <p>
                {getAccCurrency(goal.affectedBy)}
                {money(goal.saveTarget || goal.earnTarget)}
              </p>
              {goal.class === 'planner' &&
              <Fragment>
                <p>|</p>
                <p className="plan">
                  {getAccCurrency(goal.affectedBy)}
                  {money(goal.earnTarget)}
                </p>
              </Fragment>
              }
            </div>

            <div className="spent">
              <Banknote />
              <p>
                {getAccCurrency(goal.affectedBy)}
                {money(goal.saved || goal.earn || 0)}
              </p>
              {goal.class === 'planner' &&
              <Fragment>
                <p>|</p>
                <p className="plan">
                  {getAccCurrency(goal.affectedBy)}
                  {money(goal.earned || 0)}
                </p>
              </Fragment>
              }
            </div>

            <div className="due">
              <CalendarDays />
              <p>{dayjs(goal.dueDate).format('MMM DD, YY') && "No due date"}</p>
            </div>
          </div>
        }
      </div> 
    )
}
