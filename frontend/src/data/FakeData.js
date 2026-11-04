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
        "type": "expense",
        "amount": 14134,
        "note": "ewwqrh",
        "category": "food-&-drink",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "0fd5dfe7-4812-429a-ab8f-be81bf1b2c9b",
        "date": "2026-10-29 18:59:11"
    },
    {
        "type": "expense",
        "amount": 14213,
        "note": "efqnfwr",
        "category": "shopping",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "082ba5cd-a3ef-454b-af3a-9d7f3b519790",
        "date": "2026-10-29 18:59:21"
    },
    {
        "type": "expense",
        "amount": 41324,
        "note": "fjreoiwj",
        "category": "health-fitness",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "154f1725-558f-424f-b3df-56c9058ff105",
        "date": "2026-10-29 18:59:28"
    },
    {
        "type": "expense",
        "amount": 31244,
        "note": "rujiro",
        "category": "utilities",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "99caefcb-c76b-4e86-827b-de359373e00a",
        "date": "2026-10-29 18:59:38"
    },
    {
        "type": "income",
        "amount": 13434,
        "note": "ehwfr",
        "category": "salary",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "ca289c50-bffe-40d0-b760-95963973f87c",
        "date": "2026-10-29 18:59:47"
    },
    {
        "type": "income",
        "amount": 34123,
        "note": "ejretjw",
        "category": "daily-payment",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "e30450dc-3d6d-4b54-94eb-c1a9212d45bf",
        "date": "2026-10-29 18:59:56"
    },
    {
        "type": "income",
        "amount": 4345,
        "note": "rewijt",
        "category": "tips",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "a556f35c-ddb6-40a4-9b5b-0bd11b61fa51",
        "date": "2026-10-29 19:00:03"
    },
    {
        "type": "income",
        "amount": 4695,
        "note": "rwuih",
        "category": "interest",
        "accountId": "4ffdb1c1-3417-412e-a326-59e6cdb3a2f9",
        "id": "700e462e-ce1b-4bbd-8fcc-906ff3ad13e4",
        "date": "2026-10-29 19:00:10"
    }
]