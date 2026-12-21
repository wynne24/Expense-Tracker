import dayjs from "dayjs";
import { getGoalProgress } from "./get";
import { getChallRule } from '../data/challenge.js'

function getTargetReachedAt(items, target) {
  if (target <= 0) return null;

  let total = 0;

  for (const transaction of [...items].sort(
    (a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf()
  )) {
    total += transaction.amount;

    if (total >= target) return transaction.date;
  }

  return null;
};

export function calculateGoal(goal, transactions) {
  let saved = 0;
  let earned = 0;

  const savingTransactions = [];
  const earningTransactions = [];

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

      savingTransactions.push({
        date: transaction.date,
        amount,
      })
    }

    if (
      ["earner", "planner"].includes(goal.class) &&
      transaction.type === "income"
    ) {
      earned += amount;

      if (goal.class === "earner") {
        earningTransactions.push({
          date: transaction.date,
          amount,
        });
      }
    }
  }

  const goalWithTotals = { ...goal, saved, earned };
  const progress = getGoalProgress(goalWithTotals);
  const isPastDue = goal.dueDate && dayjs(goal.dueDate).isBefore(dayjs(), "day");

  let status = progress >= 100 ? "complete" : isPastDue ? "fail" : "active";

  if (goal.class === "saver") {
    status = progress < 100 ? (isPastDue ? "complete" : "active") : "fail";
  }

  if (goal.class === "planner") {
    const saveTarget = Number(goal.saveTarget);

    if (saveTarget > 0 && saved >= saveTarget) {
      status = "fail";
    }
  }

  // Challenges
  const rule = getChallRule(goal.class, goal.challenge);
  let challengeCompleted = false;

  // count as success if goal completed only
  if (status === "complete" && rule) {

    // Saver
    if (goal.class === "saver") {
      const target = Number(goal.saveTarget);
      challengeCompleted = target > 0 && saved < target * rule.maxSpendRatio;
    }

    // Earner
    if (goal.class === "earner" && goal.dueDate) {
      const target = Number(goal.earnTarget);
      let totalEarned = 0;
      let reachedAt = null;

      earningTransactions
        .sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf())
        .some((transaction) => {
          totalEarned += transaction.amount;

          if (totalEarned >= target) {
            reachedAt = dayjs(transaction.date);
            return true;
          }

          return false;
        });

      if (target > 0 && reachedAt) {
        const latestChallengeDate = dayjs(goal.dueDate)
          .startOf("day")
          .subtract(rule.daysEarly, "day")
          .endOf("day");

        challengeCompleted = !reachedAt.isAfter(latestChallengeDate);
      }
    }

    // Planner
    if (goal.class === "planner") {
      challengeCompleted =
        earned >= saved * (1 + rule.extraEarnRatio);
    }
  }

  // Get goal ended date
  const saveTargetReachedAt = getTargetReachedAt(savingTransactions, Number(goal.saveTarget));
  const earnTargetReachedAt = getTargetReachedAt(earningTransactions, Number(goal.earnTarget));

  let endedAt = null;

  if (status === "complete") {
    endedAt = goal.class === "saver" ? goal.dueDate : earnTargetReachedAt ?? goal.dueDate;
  }
  if (status === "fail") {
    endedAt = ["saver", "planner"].includes(goal.class) && saveTargetReachedAt ? saveTargetReachedAt : goal.dueDate;
  }

  return { ...goalWithTotals, progress, status, challengeCompleted, endedAt };
}