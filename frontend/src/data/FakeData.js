// For practicing ChartJS

export const fakeAccounts = [{
  id: "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
  icon: "landmark",
  name: "Main",
  type: "cash",
  currency: "$",
  description: "My Main Account",
  balance: 5000,
  income: 0,
  expense: 0,
},{
  id: "6314aa34-78dd-46b7-9e64-38a3cf6f6c04",
  icon: "wallet",
  name: "Wallet",
  type: "cash",
  currency: "฿",
  description: "Physical Wallet",
  balance: 3000,
  income: 0,
  expense: 0,
},
{
  id: "88224a1e-25fc-4f00-b9a6-3b21b7ceccd4",
  icon: "bitcoin",
  name: "Crypto Account",
  type: "investment-port",
  currency: "$",
  description: "My Bitcoin Account",
  balance: 80000,
  income: 0,
  expense: 0,
},
{
  id: "e55c949f-b0f4-4fd7-a025-f58e7d5eb1cd",
  icon: "landmark",
  name: "International Account",
  type: "bank-account",
  currency: "$",
  description: "My USD account",
  balance: 10000,
  income: 0,
  expense: 0,
},
{
  id: "70cd5d2a-9aaa-4b6c-ba9a-312e0e504350",
  icon: "credit-card",
  name: "PIG Platinum Card",
  type: "credit-card",
  currency: "฿",
  description: "My Credit Card",
  balance: 30000,
  income: 0,
  expense: 0,
}];

const fakeTransactions = [
  {
    type: "expense",
    amount: 26449,
    note: "Iphone15",
    category: "utilities",
    accountId: "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
    id: "0fd5dfe7-4812-429a-ab8f-be81bf1b2c9b",
    date: "2026-10-29 18:59:11"
  },
];

const fakeGoals = [
  {
    affectedBy: "70cd5d2a-9aaa-4b6c-ba9a-312e0e504350",
    challenge: "medium",
    class: "earner",
    dueDate: "",
    earnTarget: "100000",
    earned: 0,
    id: "5f56af87-fe6c-494a-8948-fab62df7bbcb",
    name: "Nice",
    progress: 0,
    saveTarget: "",
    saved: 0,
    startDate: "2026-11-05 01:31:37",
  }
];

const fakeGoalHistoey = [
  {
    status: 'fail',
    goalDetails: {
      affectedBy: "70cd5d2a-9aaa-4b6c-ba9a-312e0e504350",
      challenge: "medium",
      class: "earner",
      dueDate: "",
      earnTarget: "100000",
      earned: 0,
      id: "5f56af87-fe6c-494a-8948-fab62df7bbcb",
      name: "Nice",
      progress: 0,
      saveTarget: "",
      saved: 0,
      startDate: "2026-11-05 01:31:37",
    },
    date: "2026-11-05",
  }
]