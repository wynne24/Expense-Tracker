import { Plus } from "lucide-react";
import { GoalForm } from "./GoalForm";
import { GoalDetail } from "./GoalDetail";
import { GoalCurrent } from "./GoalCurrent";
import { useRef } from "react";

export function GoalPage({ accounts, addGoal, goals, curGoalIndex, setCurGoalIndex }) {
  const dialogRef = useRef(null);

  const addGoalForm = () => {
    dialogRef.current.showModal();
  };

  return (
    <>
      <title>Goals</title>

      <main>
        <div className="page-header">
          <div className="page-title">
            <h1>Goals</h1>
            <p>Bull eyes! 🎯</p>
          </div>

          <button className="add-plus" onClick={addGoalForm}>
            <Plus />
          </button>
        </div>

        <GoalForm dialogRef={dialogRef} accounts={accounts} addGoal={addGoal} />

        <GoalCurrent goals={goals} curGoalIndex={curGoalIndex} accounts={accounts}/>

        <GoalDetail
          goals={goals}
          curGoalIndex={curGoalIndex}
          setCurGoalIndex={setCurGoalIndex}
        />
      </main>
    </>
  );
}
