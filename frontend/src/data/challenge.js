
const saverChall = [
  {id: 'easy', text: 'Spend less than 10% of the target!'},
  {id: 'medium', text: 'Spend less than 30% of the target!'},
  {id: 'hard', text: 'Spend less than 50% of the target!'}
];

const earnerChall = [
  {id: 'easy', text: 'Reach the target before time is up!'},
  {id: 'medium', text: 'Beat your target by 10% before the period ends!'},
  {id: 'hard', text: 'Reach your target with only half of the period'}
];

const plannerChall = [
  {id: 'easy', text: 'Save more than spend!'},
  {id: 'medium', text: 'Earn as much as you spend!'},
  {id: 'hard', text: 'Earn 50% more than spend!'}
];

export function getGoalChall(classes, level) {
  if (level === 'none') return 'None';
  if (classes === 'saver') return saverChall.find(c => c.id === level)?.text;
  if (classes === 'earner') return earnerChall.find(c => c.id === level)?.text;
  if (classes === 'planner') return plannerChall.find(c => c.id === level)?.text;
}