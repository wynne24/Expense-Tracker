import { Routes, Route } from "react-router";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { HomePage } from "./pages/home/HomePage";
import { TransactionPage } from "./pages/transaction/TransactionPage";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { GoalPage } from "./pages/goal/GoalPage";
import { AccountPage } from "./pages/account/AccountPage";
import { ProfilePage } from "./pages/profile/ProfilePage";
import { SettingPage } from "./pages/setting/SettingPage";
import { useEffect, useState } from "react";
import { save, load } from "./utils/localStorage";
import { date } from "./utils/format";
import dayjs from "dayjs";
import "./assets/root.css";
import { updateGoalbyTrans } from "./utils/update";

function App() {
  const [theme, setTheme] = useState(load("theme") || "light");
  const [accounts, setAccounts] = useState(load("accounts") || []);
  const [transactions, setTransactions] = useState(load("transactions") || []);
  const [curAccountIndex, setCurAccountIndex] = useState(load("currentAccount") || 0);
  const [goals, setGoals] = useState(load("goals") || []);
  const [curGoalIndex, setCurGoalIndex] = useState(load("currentGoal") || 0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save("theme", theme);
    save("accounts", accounts);
    save("transactions", transactions);
    save("currentAccount", curAccountIndex);
    save("goals", goals);
    save("currentGoal", curGoalIndex);
    console.log(
      'goals', goals
    );
  }, [theme, accounts, transactions, curAccountIndex, goals, curGoalIndex]);

  // Theme
  const toggleTheme = () => {
    setTheme((cur) => (cur === "light" ? "dark" : "light"));
  };

  // Accounts
  const addAccount = (account) => {
    setAccounts((cur) => [
      ...cur,
      {
        ...account,
        id: crypto.randomUUID(),
      },
    ]);
  };

  // Transactions
  const addTransaction = (transaction) => {
    const accountId = accounts[curAccountIndex]?.id;
    const transToAdd = {
      ...transaction,
      accountId,
      id: crypto.randomUUID(),
      date: date(dayjs()),
    }

    const curGoal = goals[curGoalIndex];
    if (curGoal) {
      setGoals((curGoals) => curGoals.map((goal) => goal.id === curGoal?.id ?
        updateGoalbyTrans(goal, transToAdd) :
        goal
      ));
    }
    setTransactions(cur => [...cur, transToAdd]);
  };

  // Goals
  const addGoal = (goal) => {
    setGoals((cur) => [
      ...cur,
      {
        ...goal,
        id: crypto.randomUUID(),
        startDate: date(dayjs()),
      },
    ]);
  };

  return (
    <>
      <Sidebar />

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        accounts={accounts}
        curAccountIndex={curAccountIndex}
        setCurAccountIndex={setCurAccountIndex}
      />

      <Routes>
        <Route index element={<HomePage />} />
        <Route
          path="accounts"
          element={
            <AccountPage
              accounts={accounts}
              transactions={transactions}
              curAccountIndex={curAccountIndex}
              addAccount={addAccount}
              setCurAccountIndex={setCurAccountIndex}
            />
          }
        />
        <Route
          path="transactions"
          element={
            <TransactionPage
              accounts={accounts}
              transactions={transactions}
              curAccountIndex={curAccountIndex}
              addTransaction={addTransaction}
              theme={theme}
              setGoals={setGoals}
              goals={goals}
              curGoalIndex={curGoalIndex}
            />
          }
        />
        <Route path="goals" 
          element={
            <GoalPage 
              accounts={accounts}
              addGoal={addGoal}
              goals={goals}
              curGoalIndex={curGoalIndex}
              setCurGoalIndex={setCurGoalIndex}
            />
          } 
        />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingPage />} />
      </Routes>
    </>
  );
}

export default App;
