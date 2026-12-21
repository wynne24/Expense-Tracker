import dayjs from "dayjs";
import { demoAccounts } from "./DemoAccount.js";

const goalNames = [
  "Build an emergency fund",
  "Cut back on takeout",
  "Save for a new laptop",
  "Grow freelance income",
  "Plan a weekend trip",
  "Pay down the travel card",
  "Save for a course",
  "Increase monthly sales",
  "Keep transport costs down",
  "Build a home fund",
  "Earn from a side project",
  "Plan a family visit",
  "Save for a camera",
  "Reduce subscription costs",
  "Grow the investment fund",
  "Reach a monthly income target",
  "Set aside travel money",
  "Save for a new phone",
  "Earn from consulting",
  "Manage dining expenses",
  "Prepare for a festival",
  "Grow the business fund",
  "Save for home repairs",
  "Earn an extra bonus",
  "Plan an international trip",
  "Reduce shopping expenses",
  "Build a learning fund",
];

const classes = ["saver", "earner", "planner"];
const challenges = ["easy", "medium", "hard"];

export const demoGoals = goalNames.map((name, index) => {
  const goalClass = classes[index % classes.length];
  const account = demoAccounts[index % demoAccounts.length];
  const startDate = dayjs().subtract(150 - (index % 45), "day");
  const hasDeadline = index % 4 !== 0;
  const dueDate = hasDeadline
    ? startDate.add(45 + (index % 75), "day").format("YYYY-MM-DD")
    : "";
  const target = 2500 + (index % 9) * 1250;

  return {
    id: `demo-goal-${String(index + 1).padStart(2, "0")}`,
    name,
    affectedBy: account.id,
    class: goalClass,
    challenge: challenges[Math.floor(index / 3) % challenges.length],
    dueDate,
    startDate: startDate.format("YYYY-MM-DD HH:mm:ss"),
    saveTarget: goalClass === "saver" || goalClass === "planner" ? target : "",
    earnTarget: goalClass === "earner" || goalClass === "planner" ? target * 2 : "",
  };
});

export default demoGoals;
