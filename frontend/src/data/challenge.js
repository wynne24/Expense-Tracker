
const saverChall = [
  {id: 'easy', text: 'Spend less than 10% of the target!'},
  {id: 'medium', text: 'Spend less than 30% of the target!'},
  {id: 'hard', text: 'Spend less than 50% of the target!'}
];

const earnerChall = [
  {id: 'easy', text: 'Reach your target 1 day before the time is up!'},
  {id: 'medium', text: 'Reach your target 1 week before the time is up!'},
  {id: 'hard', text: 'Reach your target 1 month before the time is up!'}
];

const plannerChall = [
  {id: 'easy', text: 'Earn 10% more than spend!'},
  {id: 'medium', text: 'Earn 30% more than spend!'},
  {id: 'hard', text: 'Earn 50% more than spend!'}
];

export function getGoalChall(classes, level) {
  if (level === 'none') return 'None';
  if (classes === 'saver') return saverChall.find(c => c.id === level)?.text;
  if (classes === 'earner') return earnerChall.find(c => c.id === level)?.text;
  if (classes === 'planner') return plannerChall.find(c => c.id === level)?.text;
}

export const challengeRules = {
  saver: {
    easy: {maxSpendRatio: 0.1},
    medium: {maxSpendRatio: 0.3},
    hard: {maxSpendRatio: 0.5},
  },
  earner: {
    easy: {dayEarly: 1},
    medium: {dayEarly: 7},
    hard: {dayEarly: 30},
  },
  planner: {
    easy: {extraEarnRatio: 0.1},
    medium: {extraEarnRatio: 0.3},
    hard: {extraEarnRatio: 0.5},
  },
}

export function getChallRule(goalClass, challLevel) {
  return challengeRules[goalClass]?.[challLevel] ?? null;
}