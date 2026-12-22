import { Trophy, CircleX, Goal } from 'lucide-react'
import { GoalChart } from './GoalChart'
import { GoalCard } from './GoalCard'
import { Fragment, useState } from 'react';
import { getIcon, classIcons } from '../../assets/Icons';
import dayjs from 'dayjs';
import './GoalDetail.css'

export function GoalDetail({ goals, curGoalId, setCurGoalId, accounts }) {
  const activeGoals = goals.filter(goal => goal.status === 'active');
  const goaled = goals.filter(goal => goal.status !== 'active');
  const goalCompleted = goaled.filter(goal => goal.status === 'complete');
  const goalFailed = goaled.filter(goal => goal.status === 'fail');

  const [goalHisTypeSum, setGoalHisTypeSum] = useState('all');

  const goalHistory = goals.filter((goal) => {
    if (goal.status === "active") return false;
    if (goalHisTypeSum === "complete") return goal.status === "compelete";
    if (goalHisTypeSum === "failed") return goal.status === "fail";
    return true;
  });

  const handleGoalHistory = (val) => {
    setGoalHisTypeSum(val);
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
                  curGoalId={curGoalId}
                  setCurGoalId={setCurGoalId} 
                  accounts={accounts}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="list-container goal-his-container">
        <div className="goal-history">
          <div className="goal-history-header list-header">
            <select className="filter" onChange={e => handleGoalHistory(e.target.value)}>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>

            <div className="score">
              {goalHisTypeSum === 'all' && (
                <Fragment>
                  <Goal />
                  <p>{goalHistory.length}</p>
                </Fragment>
              )}

              {goalHisTypeSum === 'completed' && (
                <Fragment>
                  <Trophy />
                  <p className='completed'>{goalCompleted.length}</p>
                </Fragment>
              )}

              {goalHisTypeSum === 'failed' && (
                <Fragment>
                  <CircleX />
                  <p className='failed'>{goalFailed.length}</p>
                </Fragment>
              )}
            </div>
          </div>

          <div className='goal-history-list'>
            {goalHistory.map((his) => {
              return (
                <div
                  key={his.id}
                  className={his.status === 'fail' ? "goal-history-card fail" : "goal-history-card"}>
                  <div className='icon'>
                    {getIcon(his.class, classIcons)}
                  </div>

                  <div className='details'>
                    <div className='top'>
                      <span className="status">{his.status === 'fail' ? 'Failed!' : 'Completed!'}</span>
                      <span className="date">{dayjs(his.endedAt).format('MMM DD, YY')}</span>
                    </div>
                    <p>{his.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <GoalChart goalCompleted={goalCompleted} goalFailed={goalFailed} />
      
    </div>
  );
}