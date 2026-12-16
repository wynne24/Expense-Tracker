import { X, Trash } from "lucide-react";
import { getIcon, classIcons } from "../../assets/Icons";
import { ConfirmForm } from "../../components/ConfirmForm"
import { useRef, useState } from "react";
import "./GoalForm.css";

export function  GoalEdit({ listRef, goals, deleteGoal, editGoalForm }) {
  const [selectedGoal, setSelectedGoal] = useState(null);

  const cfRef = useRef(null);

  const closeEditForm = () => {
    listRef.current.close();
  };

  const deletingGoal = (goal) => {
    setSelectedGoal(goal)
    closeEditForm();
    cfRef.current.showModal();
  }

  const cancelDelete = () => {
    cfRef.current.close();
    setSelectedGoal(null);
    editGoalForm();
  };

  const confirmDelete = () => {
    if (!selectedGoal) return;

    deleteGoal(selectedGoal.id);
    cancelDelete();
  };

  return (
    <>
      <dialog ref={listRef}>
        <form method="dialog">
          <div className="form-header">
            <p>Goals Manager</p>
            <button type="button" onClick={closeEditForm}>
              <X />
            </button>
          </div>

          {goals.length > 0 ? goals.map((g) => {
            return (
              <div className="edit-list" key={g.id}>
                <div className="flex-box">
                  {getIcon(g.class, classIcons)}
                  <p style={{ fontWeight: "600" }}>{g.name}</p>
                </div>

                <button 
                  type="button" 
                  className="edit-btn trash" 
                  onClick={() => deletingGoal(g)}
                >
                  <Trash />
                </button>
              </div>
            );
          }) : <p>No goal yet...</p>}
        </form>
      </dialog>

      <ConfirmForm 
        cfRef={cfRef} 
        yes={confirmDelete}
        no={cancelDelete}
        text={`Delete "${selectedGoal?.name}"? This goal progress will be loss perminently.`}
      />
    </>
  );
}
