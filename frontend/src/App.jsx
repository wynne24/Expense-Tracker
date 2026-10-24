import { Routes, Route } from 'react-router'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { HomePage }from './pages/home/HomePage'
import { TransactionPage }from './pages/transaction/TransactionPage'
import { DashboardPage }from './pages/dashboard/DashboardPage'
import { GoalPage }from './pages/goal/GoalPage'
import { AccountPage }from './pages/account/AccountPage'
import { ProfilePage }from './pages/profile/ProfilePage'
import { useEffect, useState } from 'react'
import { save, load } from './utils/localStorage'
import { date } from './utils/format'
import dayjs from 'dayjs'
import './assets/root.css'

function App() {
  const [accounts, setAccounts] = useState(load('accounts') || []);
  const [transactions, setTransactions] = useState(load('transactions') || [])

  useEffect(() => {
    save('accounts', accounts);
    console.log(accounts);
    save('transactions', transactions)
    console.log(transactions);
  }, [accounts, transactions])

  // Account
  const addAccount = (account) => {
    setAccounts(cur => [...cur, {
      ...account,
      id: crypto.randomUUID(),
      current: cur.length === 0,
    }]);
  }

  const changeCurrentAccount = (accountId) => {
    setAccounts(curAccount => curAccount.map(account => ({
      ...account,
      current: account.id === accountId
    })));
  }

  // Transactions
  const addTransaction = (transaction) => {
    const currentAccount = accounts.find(account => account.current);

    setTransactions(cur => [...cur, {
      ...transaction,
      accountId: currentAccount.id,
      id: crypto.randomUUID(),
      date: date(dayjs()),
    }])
  }

  return (
    <>
      <Sidebar />

      <Header />
    
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="accounts" element={
          <AccountPage
            accounts={accounts} 
            transactions={transactions}
            addAccount={addAccount}
            changeCurrentAccount={changeCurrentAccount} />} />
        <Route path="transactions" element={
          <TransactionPage 
            accounts={accounts}
            transactions={transactions}
            addTransaction={addTransaction}
          />} />
        <Route path="goals" element={<GoalPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App
