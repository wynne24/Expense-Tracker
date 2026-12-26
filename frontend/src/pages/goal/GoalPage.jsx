import { Plus, Lock, SquarePen } from "lucide-react";
import { GoalForm } from "./GoalForm";
import { GoalDetail } from "./GoalDetail";
import { GoalCurrent } from "./GoalCurrent";
import { GoalEdit } from './GoalEdit'
import { useRef } from "react";
import { NavLink } from "react-router";

export function GoalPage({ accounts, addGoal, goals, curGoalId, setCurGoalId, deleteGoal }) {
  const dialogRef = useRef(null);
  const listRef = useRef(null);

  const addGoalForm = () => {
    dialogRef.current.showModal();
  };

  const editGoalForm = () => {
    listRef.current.showModal();
  }

  return (
    <>
      <title>Goals</title>

      <main className="goal-page">
        {accounts.length > 0 || (
          <div className="page-lock">
            <Lock />
            <p>Get an <NavLink to="/accounts" className="guide">Account / Wallet</NavLink> to unlock!</p>
          </div>
        )}

        <div className="page-header">
          <div className="page-title">
            <h1>Goals</h1>
            <p>Plan, track, and reach your financial milestones. 🎯</p>
          </div>

          <div className="btns-container">
            <button className="add-plus" onClick={editGoalForm}>
              <SquarePen />
            </button>
            <button className="add-plus" onClick={addGoalForm}>
              <Plus />
            </button>
          </div>
        </div>

        <GoalEdit listRef={listRef} goals={goals} deleteGoal={deleteGoal} editGoalForm={editGoalForm}/>

        <GoalForm dialogRef={dialogRef} accounts={accounts} addGoal={addGoal} setCurGoalId={setCurGoalId} goals={goals}/>

        <GoalCurrent goals={goals} curGoalId={curGoalId} accounts={accounts}/>

        <GoalDetail
          goals={goals}
          curGoalId={curGoalId}
          setCurGoalId={setCurGoalId}
          accounts={accounts}
        />
      </main>
    </>
  );
}
