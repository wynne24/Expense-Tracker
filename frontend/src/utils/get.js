import { incomeCategories, expenseCategories } from '../data/category'
import dayjs from 'dayjs';

export function getColor(transType, id) {
  const category = transType === 'income' ? 
    incomeCategories.find(cat => cat.id === id) :
    expenseCategories.find(cat => cat.id === id);
  return category?.color;
}

export function sum(nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}

export function getTxSum(trans) {
  let sum = 0;

  for (const tran of trans) {
    tran.type ==='income' ? sum += tran.amount : sum -= tran.amount;
  }
  return sum;
}

export function get1stTxDate(trans) {
  if (trans.length === 0) return dayjs();
  return trans.reduce((earliest, tran) => {
    const cur = dayjs(tran.date);
    return cur.isBefore(earliest) ? cur : earliest;
  }, dayjs(trans[0].date))
}

export function getAccTotals(trans) {
  return trans.reduce((acc, tran) => {
    const val = Math.abs(Number(tran.amount) || 0);

    if (tran.type === "income") {
      acc.income += val;
    } else if (tran.type === 'expense') {
      acc.expense += val;
    }
    return acc;
  }, {income: 0, expense: 0});
}

export function filterByTransType(val, transactions) {
  if (val !== 'all') {
    return transactions.filter((trans) => trans.type === val);
  }
  return transactions;
}

export function filterByTimeframe(val, transactions) {
  return transactions.filter((trans) => {
    const listDate = dayjs(trans.date);
    const now = dayjs();

    switch (val) {
      case "day":
        return listDate.isSame(now, "day");
      case "week":
        return (
          listDate.isAfter(now.startOf("week")) ||
          listDate.isSame(now.startOf("week"))
        );
      case "month":
        return listDate.isSame(now, "month");
      case "year":
        return listDate.isSame(now, "year");
      case "all":
      default:
        return true;
    }
  });
};

export function getPeriodEndDate(number) {
  return dayjs().add(number, 'day').format('YYYY-MM-DD');
}

export function getDaysLeft(endDate) {
  return dayjs(endDate).diff(dayjs(), 'day');
}

export function getDaysElapsed(startDate) {
  return dayjs().diff(dayjs(startDate), 'day');
}

export function getPercent(cur, target) {
  return target > 0 ? Math.min(100, (cur / target) * 100) : 0;
}

export function getGoalProgress(goal) {
  const saveTarget = parseFloat(goal?.saveTarget);
  const earnTarget = parseFloat(goal?.earnTarget);

  if (goal?.class === 'saver') {
    return Math.floor(getPercent(goal.saved, saveTarget) ?? 0);
  }
  if (goal?.class === 'earner') {
    return Math.floor(getPercent(goal.earned, earnTarget) ?? 0);
  }
  if (goal?.class === 'planner') {
    return Math.floor(getPercent(goal.earned, earnTarget) ?? 0);
  }
  return 0;
}

export function getDateDiff(startDate, endDate) {
  const start = dayjs(startDate).startOf('day');
  const end = dayjs(endDate).startOf('day');
  return end.diff(start, 'day');
}