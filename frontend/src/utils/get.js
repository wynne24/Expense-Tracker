import { incomeCategories, expenseCategories } from '../data/category'
import dayjs from 'dayjs';

export function getColor(transType, id) {
  const category = transType === 'income' ? 
    incomeCategories.find(cat => cat.id === id) :
    expenseCategories.find(cat => cat.id === id);
  return category?.color;
}

export function getTxSum(trans) {
  let sum = 0;

  for (const tran of trans) {
    tran.type === 'income' ? sum += tran.amount : sum -= tran.amount;
  }
  return sum;
}

export function filterByTimeframe(val, transactions) {
  const now = dayjs();

  return transactions.filter((trans) => {
    const listDate = dayjs(trans.date);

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