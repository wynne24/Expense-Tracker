import dayjs from "dayjs";
import { getGoalProgress } from "./get";

export function calculateGoal(goal, transactions) {
  let saved = 0;
  let earned = 0;

  for (const transaction of transactions) {
    const matchesAccount =
      goal.affectedBy === "all" ||
      goal.affectedBy === transaction.accountId;

    const transactionDate = dayjs(transaction.date);
    const isAfterStart =
      !goal.startDate || !transactionDate.isBefore(dayjs(goal.startDate));
    const isBeforeDue =
      !goal.dueDate ||
      !transactionDate.isAfter(dayjs(goal.dueDate).endOf("day"));

    if (!matchesAccount || !isAfterStart || !isBeforeDue) continue;

    const amount = Number(transaction.amount);
    if (!Number.isFinite(amount) || amount <= 0) continue;

    if (
      ["saver", "planner"].includes(goal.class) &&
      transaction.type === "expense"
    ) {
      saved += amount;
    }

    if (
      ["earner", "planner"].includes(goal.class) &&
      transaction.type === "income"
    ) {
      earned += amount;
    }
  }

  const goalWithTotals = { ...goal, saved, earned };
  const progress = getGoalProgress(goalWithTotals);
  const isPastDue = goal.dueDate && dayjs(goal.dueDate).isBefore(dayjs(), "day");

  let status = progress >= 100 ? "complete" : isPastDue ? "fail" : "active";

  if (goal.class === "saver") {
    status = progress < 100 ? (isPastDue ? "complete" : "active") : "fail";
  }

  return { ...goalWithTotals, progress, status };
}