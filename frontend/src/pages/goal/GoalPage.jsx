import {
  Plus,
  Flag,
  PiggyBank,
  AlarmClock,
  Goal,
  CalendarDays,
  Banknote,
  Shield,
} from "lucide-react";
import { GoalForm } from "./GoalForm";
import { GoalDetail } from "./GoalDetail";
import { useRef } from "react";
import "./GoalPage.css";

export function GoalPage({ accounts, addGoal, goals, curGoalIndex }) {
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

        <div className="cur-goal-container">
          <div className="cur-goal">
            <div className="cur-goal-top">
              <div className="top-sec">
                <p className="name">Beat Elon Musk</p>
                <div>
                  <AlarmClock />
                  <p>4 Days left!</p>
                </div>
              </div>

              <div className="bot-sec">
                <span className="challenge sub-text">
                  Challenge: Get richer than Elon Musk in 5 days
                </span>
                <span className="sub-text">Crypto Account</span>
              </div>
            </div>

            <div className="cur-goal-bottom">
              <div className="progress-wrapper">
                <div className="piggy-track" style={{ width: `78%` }}>
                  <PiggyBank />
                </div>
                <div className="progress-track">
                  <div className="progress" style={{ width: `78%` }}></div>

                  {/* Progress Mark */}
                  <div className="tick" style={{ left: "20%" }}></div>
                  <div className="tick" style={{ left: "40%" }}></div>
                  <div className="tick" style={{ left: "60%" }}></div>
                  <div className="tick" style={{ left: "80%" }}></div>
                </div>

                <div className="progress-marker">
                  <p style={{ left: "0%", transform: "translateX(0%)" }}>
                    Start
                  </p>
                  <p style={{ left: "20%" }}>20%</p>
                  <p style={{ left: "40%" }}>40%</p>
                  <p style={{ left: "60%" }}>60%</p>
                  <p style={{ left: "80%" }}>80%</p>
                </div>
              </div>

              <div className="end-point">
                <Flag />
                <p>78%</p>
              </div>
            </div>
          </div>

          <div className="cur-goal-right">
            <div className="class">
              <Shield />
              <p>Saver</p>
            </div>
            
            <div className="target">
              <Goal />
              <p>$30,000.00</p>
              <p>|</p>
              <p className="plan">$20,000.00</p>
            </div>

            <div className="spent">
              <Banknote />
              <p>$23,232.00</p>
              <p>|</p>
              <p className="plan">$12,464.00</p>
            </div>

            <div className="due">
              <CalendarDays />
              <p>Dec 22, 26</p>
            </div>
          </div>
        </div>

        <GoalDetail />
      </main>
    </>
  );
}
