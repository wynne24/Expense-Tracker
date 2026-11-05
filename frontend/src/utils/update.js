import { getGoalProgress } from "./get";
import dayjs from "dayjs";

export function updateGoalbyTrans(goal, transaction) {
  const matchesAcc =
    goal.affectedBy === 'all' ||
    goal.affectedBy === transaction.accountId;

  const addsToSaved =
    matchesAcc &&
    ['saver', 'planner'].includes(goal.class) &&
    transaction.type === 'expense';

  const addsToEarned =
    matchesAcc &&
    ['earner', 'planner'].includes(goal.class) &&
    transaction.type === 'income';

  if (!addsToSaved && !addsToEarned) return goal;
  
  const amount = Number(transaction.amount);

  if (!Number.isFinite(amount) || amount <= 0) return goal;
  
  const updatedGoal = {
    ...goal,
    saved: Number(goal.saved || 0) + (addsToSaved ? amount : 0),
    earned: Number(goal.earned || 0) + (addsToEarned ? amount : 0),
  }

  const progress = getGoalProgress(updatedGoal);
  const isPastDue = updatedGoal.dueDate && dayjs(updatedGoal.dueDate).isBefore(dayjs(), 'day');
  let status = progress >= 100 ? 'complete' : isPastDue ? 'fail' : 'active';
  if (updatedGoal.class === 'saver') {
    status = progress < 100 ? isPastDue ? 'complete' : 'active' : 'fail'; 
  }
  
  return {...updatedGoal, progress, status};
}