import { Trophy, CircleX, BadgeCheck, BadgeX } from 'lucide-react'
import { GoalChart } from './GoalChart'
import { GoalCard } from './GoalCard'
import dayjs from 'dayjs';
import './GoalDetail.css'
import { useState } from 'react';

export function GoalDetail({ goals, curGoalIndex, setCurGoalIndex }) {
  const activeGoals = goals.filter(goal => goal.status === 'active');
  const goaled = goals.filter(goal => goal.status !== 'active');
  const goalCompleted = goaled.filter(goal => goal.status === 'complete');
  const goalFailed = goaled.filter(goal => goal.status === 'fail');

  const [goalHistory, setGoalHistory] = useState(goaled);

  const handleGoalHistory = (val) => {
    switch (val) {
      case 'completed':
        setGoalHistory(goalCompleted);
        break;
      case 'failed':
        setGoalHistory(goalFailed);
        break;
      default:
        setGoalHistory(goaled);
    }
  }

  return (
    <div className="goal-details-container">
      <div className="list-container goal-list-container">
        <div className="active-goal">
          <div className="active-goal-header list-header">
            <p>{activeGoals.length} On going {activeGoals.length > 1 ? 'goals' : 'goal'}</p>
          </div>

          <div className="list">
            {activeGoals.map((goal, i) => {
              return (
                <GoalCard 
                  className="goal-page-card"
                  key={goal.id}
                  i={i}
                  goal={goal}
                  curGoalIndex={curGoalIndex}
                  setCurGoalIndex={setCurGoalIndex} 
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="list-container">
        <div className="goal-history">
          <div className="goal-history-header list-header">
            <select className="filter" onChange={e => handleGoalHistory(e.target.value)}>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>

            <div className="score">
              <Trophy />
              <p className='completed'>{goalCompleted.length}</p>

              <CircleX />
              <p className='failed'>{goalFailed.length}</p>
            </div>
          </div>

          {goalHistory.map((his) => {
            return (
              <div
                key={his.id}
                className={his.status === 'fail' ? "goal-history-card fail" : "goal-history-card"}>
                <div className='icon'>
                  {his.status === 'fail' ? <BadgeX /> : <BadgeCheck />}
                </div>

                <div className='details'>
                  <div className='top'>
                    <span>{his.status === 'fail' ? 'Failed!' : 'Completed!'}</span>
                    <span className="date">{dayjs(his.date).format('MMM DD, YY')}</span>
                  </div>
                  <p>{his.name}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <GoalChart />
      
    </div>
  );
}