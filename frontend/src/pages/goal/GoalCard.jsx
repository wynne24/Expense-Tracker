import { idToName } from '../../utils/format';
import { getDaysLeft } from '../../utils/get';
import { getIcon, classIcons } from '../../assets/Icons';
import './GoalCard.css'

export function GoalCard({ goal, curGoalIndex, i, setCurGoalIndex, style }) {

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

  return (
    <button
      style={style}
      className={curGoalIndex === i ? "goal-card goal-card-active" : "goal-card"} 
      onClick={() => setCurGoalIndex(i)} >
      <div className="top-row">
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
          <p>{goal.dueDate && `${getDaysLeft(goal.dueDate)}D left!`}</p>
          <div className={curGoalIndex === i ? 
            `${goal.class} ${goal.class}-active` : 
            goal.class}
          >
            {getIcon(goal.class, classIcons)}
          </div>
        </div>
      </div>

      <div className="bottom-row">
        <div className="progress-track">
          <div className={goal.class === 'saver' ? "progress progress-red" : "progress"} style={{width: `${goal.progress}%`}}></div>
        </div>
        <p>{goal.progress}%</p>
      </div>
    </button>
  );
}