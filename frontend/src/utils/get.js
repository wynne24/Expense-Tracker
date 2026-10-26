import { incomeCategories, expenseCategories } from '../data/category'

export function getCur(accounts) {
  return accounts.find(acc => acc.current);
}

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