import { idToName } from '../../utils/format';
import { getDaysLeft, getPercent } from '../../utils/get';
import { getIcon, classIcons } from '../../assets/Icons';
import './GoalCard.css'

export function GoalCard({ goal, curGoalId, setCurGoalId, style, accounts }) {

  const handleLevelColor = (chall) => {
    switch (chall) {
      case 'easy':
        return '#72c060';
      case 'medium':
        return '#df9a46';
      case 'hard':
        return '#f75555';
    }
  };

  const getAccName = (id) => {
    if (id === 'all') return;
    return accounts?.find(acc => acc.id === id).name;
  }

  return (
    <button
      style={style}
      className={curGoalId === goal.id ? "goal-card goal-card-active" : "goal-card"} 
      onClick={() => setCurGoalId(goal.id)} >
      <div className="top-row">

      
      <div className="top">
          <div className="left">
            <p className="name">{goal.name}</p>
            {goal.challenge !== 'none' && (
              <p 
                className="level"
                style={{backgroundColor: handleLevelColor(goal.challenge)}}
              >
                {goal.challenge && idToName(goal.challenge)}
              </p>
            )}
          </div>
          <div className="right">
            {goal.status === 'active' && 
              <p>{goal.dueDate && `${getDaysLeft(goal.dueDate)}D left!`}</p>
            }
            {goal.status === 'complete' && <p style={{color: '#77ad77'}}>Completed!</p>}
            {goal.status === 'fail' && <p style={{color: '#be8080'}}>Failed!</p>}
            <div className={curGoalId === goal.id ? 
              `${goal.class} ${goal.class}-active` : 
              goal.class}
            >
              {getIcon(goal.class, classIcons)}
            </div>
          </div>
        </div>
        <p className="goal-card-acc-name">{getAccName(goal.affectedBy) || "All"}</p>
      </div>

      <div className="bottom-row">
        <div className="progress-track">
          <div className={goal.class === 'saver' ? "progress progress-red" : "progress"} style={{width: `${goal.progress}%`}}></div>
          
          {goal.class === 'planner' && 
            <div 
            className="progress progress-red" 
            style={{width: `${getPercent(goal.saved, Number(goal.saveTarget))}%`}}>
          </div>}
        </div>
        <p>{goal.progress}%</p>
      </div>
    </button>
  );
}