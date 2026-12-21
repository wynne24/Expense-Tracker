import dayjs from "dayjs";
import { expenseCategories, incomeCategories } from "./category.js";
import { demoAccounts } from "./DemoAccount.js";

// Seeded generation keeps the demo repeatable while spreading transactions
// across the accounts, categories, and previous six months.
let seed = 24681357;
const random = () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};

const pick = (items) => items[Math.floor(random() * items.length)];
const notes = [
  "Groceries",
  "Monthly bill",
  "Coffee with a friend",
  "Bus and train",
  "Online order",
  "Weekend lunch",
  "Freelance payment",
  "Monthly paycheck",
  "Pharmacy",
  "Book shop",
  "Fuel",
  "Subscription",
  "Dinner",
  "Client invoice",
  "Gift",
  "Home supplies",
];

export const demoTransactions = Array.from({ length: 400 }, (_, index) => {
  const type = random() < 0.72 ? "expense" : "income";
  const category = pick(type === "expense" ? expenseCategories : incomeCategories);
  const account =
    index < demoAccounts.length ? demoAccounts[index] : pick(demoAccounts);
  const minutesAgo = Math.floor(random() * 730 * 24 * 60);
  const amount = Math.round((type === "expense" ? 80 + random() * 4200 : 500 + random() * 18000) * 100) / 100;
  const date = dayjs()
    .subtract(minutesAgo, "minute")
    .format("YYYY-MM-DD HH:mm:ss");

  return {
    id: `demo-transaction-${String(index + 1).padStart(3, "0")}`,
    accountId: account.id,
    type,
    amount,
    note: pick(notes),
    category: category.id,
    date,
  };
});

export default demoTransactions;
