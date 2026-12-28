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
import { useEffect, useMemo, useState, useRef } from "react";
import { save, load } from "./utils/localStorage";
import { date } from "./utils/format";
import { getAccTotals } from "./utils/get";
import { calculateGoal } from "./utils/goalProgress";
import { demoAccounts } from "./data/DemoAccount";
import { demoTransactions } from "./data/DemoTrasaction";
import { demoGoals } from "./data/DemoGoal";
import { IntroPage } from "./components/IntroPage";
import { AccountForm } from "./pages/account/AccountForm";
import dayjs from "dayjs";
import "./styles/root.css";
import "./styles/responsive.css";
import { Navbar } from "./components/Navbar";

function App() {
  const [showIntro, setShowIntro] = useState(() => load("seenIntro") !== true);
  const [leaving, setLeaving] = useState(false);
  const [toggleSidebar, setToggleSidebar] = useState(window.innerWidth > 480);
  const [theme, setTheme] = useState(load("theme") || "light");
  const [accounts, setAccounts] = useState(load("accounts") || []);
  const [transactions, setTransactions] = useState(load("transactions") || []);
  const [curAccountIndex, setCurAccountIndex] = useState(
    load("currentAccount") || 0,
  );
  const [goals, setGoals] = useState(load("goals") || []);
  const [curGoalId, setCurGoalId] = useState(load("curGoalId") || "");
  const [profile, setProfile] = useState(() => {
    const curProfile = load("profile");
    return {
      name: curProfile?.name ?? "Poor Guest",
      avatar: curProfile?.avatar ?? "cat",
    };
  });

  const accFormRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    save("theme", theme);
    save("accounts", accounts);
    save("transactions", transactions);
    save("currentAccount", curAccountIndex);
    save("goals", goals);
    save("curGoalId", curGoalId);
    save("profile", profile);
  }, [
    theme,
    accounts,
    transactions,
    curAccountIndex,
    goals,
    curGoalId,
    profile,
  ]);

  // Theme
  const toggleTheme = () => {
    setTheme((cur) => (cur === "light" ? "dark" : "light"));
  };

  // Data Manager
  const saveCurrentData = () => {
    const snapshot = {accounts, transactions, goals, curAccountIndex, curGoalId};
    save("saveData", snapshot);
  }

  const clearAppData = () => {
    saveCurrentData();
    setAccounts([]);
    setTransactions([]);
    setGoals([]);
    setCurAccountIndex(0);
    setCurGoalId("");
    setShowIntro(false);
  };
  
  const loadDemoData = () => {
    saveCurrentData();
    setAccounts(structuredClone(demoAccounts));
    setTransactions(structuredClone(demoTransactions));
    setGoals(structuredClone(demoGoals));
    setCurAccountIndex(0);
    setCurGoalId(demoGoals[0]?.id ?? "");
  };

  const restoreData = () => {
    const saved = load("saveData");
    if (!saved) return;
    setAccounts(saved.accounts);
    setTransactions(saved.transactions);
    setGoals(saved.goals);
    setCurAccountIndex(saved.curAccountIndex);
    setCurGoalId(saved.curGoalId);
  }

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
  const accountTrans = accounts[curAccountIndex]
    ? transactions.filter(
        (trans) => trans.accountId === accounts[curAccountIndex].id,
      )
    : [];
  const accTotals = useMemo(() => {
    return accounts.map((acc) => {
      const accTrans = transactions.filter(
        (trans) => trans.accountId === acc.id,
      );
      const { income, expense } = getAccTotals(accTrans);
      return {
        ...acc,
        income,
        expense,
        curBalance: acc.balance + income - expense,
      };
    });
  }, [accounts, transactions, curAccountIndex]);

  const updateAcc = (updated) => {
    setAccounts((cur) =>
      cur.map((acc) => (acc.id === updated.id ? updated : acc)),
    );
  };

  const deleteAcc = (accountId) => {
    setAccounts((cur) => cur.filter((acc) => acc.id !== accountId));
    setTransactions((cur) =>
      cur.filter((trans) => trans.accountId !== accountId),
    );
    setGoals((cur) => cur.filter((goal) => goal.affectedBy !== accountId));
    setCurAccountIndex(0);
    setCurGoalId("");
  };

  // Transactions
  const addTransaction = (transaction) => {
    const accountId = accounts[curAccountIndex]?.id;
    const transToAdd = {
      ...transaction,
      accountId,
      id: crypto.randomUUID(),
      date: date(dayjs()),
    };

    setTransactions((cur) => [...cur, transToAdd]);
  };

  const updateTran = (updated) => {
    setTransactions((cur) =>
      cur.map((tran) => (tran.id === updated.id ? updated : tran)),
    );
  };

  const deleteTran = (tranId) => {
    setTransactions((cur) => cur.filter((tran) => tran.id !== tranId));
  };

  // Goals
  const addGoal = (goal) => {
    const newGoal = {...goal, id: crypto.randomUUID(), startDate: date(dayjs())}
    setGoals(cur => [...cur, newGoal]);
    setCurGoalId(curId => curId || newGoal.id);
  };

  const deleteGoal = (goalId) => {
    setGoals((cur) => cur.filter((goal) => goal.id !== goalId));
    setCurGoalId((curId) => (curId === goalId ? "" : curId));
  };

  const goalsForUI = useMemo(
    () => goals.map((g) => calculateGoal(g, transactions)),
    [goals, transactions],
  );

  const finishIntro = () => {
    save("seenIntro", true);
    setLeaving(true);
  };

  const introEnd = () => {
    setShowIntro(false);
    accFormRef.current.showModal();
  }

  return (
    <>
      {toggleSidebar && window.innerWidth <= 480 && (
        <button
          className="black-screen"
          onClick={() => setToggleSidebar(false)}
        ></button>
      )}
      
      <Sidebar
        toggleSidebar={toggleSidebar}
        setToggleSidebar={setToggleSidebar}
      />
      
      <Navbar />

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        accounts={accounts}
        curAccountIndex={curAccountIndex}
        accTotals={accTotals}
        setCurAccountIndex={setCurAccountIndex}
        profile={profile}
        setToggleSidebar={setToggleSidebar}
      />

      <Routes>
        <Route
          index
          element={
            <HomePage
              accounts={accounts}
              accTotals={accTotals}
              curAccountIndex={curAccountIndex}
              transactions={transactions}
              theme={theme}
              goals={goalsForUI}
              addAccount={addAccount}
              addTransaction={addTransaction}
              addGoal={addGoal}
            />
          }
        />
        <Route
          path="accounts"
          element={
            <AccountPage
              accounts={accounts}
              curAccountIndex={curAccountIndex}
              accountTrans={accountTrans}
              addAccount={addAccount}
              setCurAccountIndex={setCurAccountIndex}
              accTotals={accTotals}
              updateAcc={updateAcc}
              deleteAcc={deleteAcc}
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
              goals={goalsForUI}
              curGoalId={curGoalId}
              updateTran={updateTran}
              deleteTran={deleteTran}
            />
          }
        />
        <Route
          path="goals"
          element={
            <GoalPage
              accounts={accounts}
              addGoal={addGoal}
              goals={goalsForUI}
              curGoalId={curGoalId}
              setCurGoalId={setCurGoalId}
              deleteGoal={deleteGoal}
            />
          }
        />
        <Route
          path="dashboard"
          element={
            <DashboardPage
              accounts={accounts}
              transactions={transactions}
              curAccountIndex={curAccountIndex}
              accTotals={accTotals}
              goals={goalsForUI}
              theme={theme}
              curGoalId={curGoalId}
            />
          }
        />
        <Route
          path="profile"
          element={
            <ProfilePage
              acc={accounts[curAccountIndex]}
              accTotals={accTotals}
              transactions={transactions}
              goals={goalsForUI}
              profile={profile}
              setProfile={setProfile}
            />
          }
        />
        <Route
          path="settings"
          element={
            <SettingPage
              theme={theme}
              toggleTheme={toggleTheme}
              clearAppData={clearAppData}
              loadDemoData={loadDemoData}
              restoreData={restoreData}
              saveCurrentData={saveCurrentData}
            />
          }
        />
      </Routes>

      {showIntro && (
        <IntroPage
          done={finishIntro}
          leaving={leaving}
          onExitEnd={introEnd}
        />
      )}

      <AccountForm dialogRef={accFormRef} addAccount={addAccount} accounts={accounts}/>
    </>
  );
}

export default App;
