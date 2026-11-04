import { useState, useRef, Fragment } from "react";
import { X } from 'lucide-react'
import { getIcon, classIcons } from '../../assets/Icons'
import { idToName } from "../../utils/format";
import { getPeriodEndDate } from "../../utils/get";
import './GoalForm.css'
 
const newGoal = {
  id: "",
  name: 'New Goal',
  affectedBy: 'all',
  dueDate: '',
  saveTarget: '',
  earnTarget: '',
  saved: 0,
  earned: 0,
  progress: 0,
  class: 'saver',
  challenge: 'none',
};

export function GoalForm({ dialogRef, accounts, addGoal }) {
  const [goal, setGoal] = useState(newGoal);
  const [classes, setClasses] = useState('saver');
  const [dateInput, setDateInput] = useState(false);

  const inputRef = useRef(null);

  const closeGoalForm = () => {
    dialogRef.current.close();
  }

  const handlePeriod = (e) => {
    let val = e.target.value;

    if (val === 'set-date') {
      setDateInput(true);
      val = '';
    } else setDateInput(false);

    switch (val) {
      case 'week':
        val = getPeriodEndDate(7);
        break;
      case 'month':
        val = getPeriodEndDate(30);
        break;
      case 'year':
        val = getPeriodEndDate(365);
        break;
      default:
        val = '';
    }
  
    setGoal(cur => ({...cur, dueDate: val}));
  }

  const handleClassChange = (e) => {
    const val = e.target.id;
    setGoal(cur => ({...cur, class: val}));
    setClasses(val);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (classes === 'saver' && !goal.saveTarget) {
      inputRef.current.focus();
      return;
    }
    if (classes === 'earner' && !goal.earnTarget) {
      inputRef.current.focus();
      return;
    }
    if (classes === 'planner' && !goal.saveTarget && !goal.earnTarget) {
      inputRef.current.focus();
      return;
    }

    addGoal(goal);
    closeGoalForm();
    setGoal(newGoal);
    e.currentTarget.reset();
  }

  return (
    <dialog ref={dialogRef}>
      <form method="dialog" onSubmit={handleSubmit}>
        <div className="form-header">
          <p>{goal.name || 'New Goal'}</p>
          <button type="button" onClick={closeGoalForm}>
            <X />
          </button>
        </div>

        <div>
          <div className="icon-selector">
            <div className="class">
              <label htmlFor="saver">
                {getIcon('saver', classIcons)}
                <input
                  id="saver"
                  type="radio"
                  name="class-pick"
                  defaultChecked
                  onChange={handleClassChange}
                />
              </label>
              <p>Saver</p>
            </div>

            <div className="class">
              <label htmlFor="earner">
                {getIcon('earner', classIcons)}
                <input
                  id="earner"
                  type="radio"
                  name="class-pick"
                  onChange={handleClassChange}
                />
              </label>
              <p>Earner</p>
            </div>

            <div className="class">
              <label htmlFor="planner">
                {getIcon('planner', classIcons)}
                <input
                  id="planner"
                  type="radio"
                  name="class-pick"
                  onChange={(handleClassChange)}
                />
              </label>
              <p>Planner</p>
            </div>
          </div>

          <p className="class-tips">Class: {idToName(goal.class)}</p>
          {classes === 'saver' && <p className="class-tips">Spend less than the target during the period</p>}
          {classes === 'earner' && <p className="class-tips">Reach your target within the period</p>}
          {classes === 'planner' && <p className="class-tips">Earn and save in the period of time</p>}
        </div>

        <div className="input-container">
          <div className="name-input">
            <div className="text-input">
              <p>Goal name</p>

              <input
                name="account-name"
                id="account-name"
                type="text"
                placeholder="Name"
                autoComplete="off"
                autoFocus
                onChange={(e) => {
                  setGoal(cur => ({...cur, name: e.target.value}));
                }}
              />
            </div>

            <div className="select-input">
              <p>Affected by</p>

              <select value={goal.affectedBy} onChange={(e) => {
                setGoal(cur => ({...cur, affectedBy: e.target.value}));
              }}>
                <option value="all">All accounts</option>
                {accounts.map((acc) => {
                  return <option key={acc.id} value={acc.id}>{acc.name}</option>
                })}
              </select>
            </div>
          </div>

          <div className="start-amount-input">
            <div className="text-input">
              <p>{classes === 'planner' ? 'Save Target' : 'Target'}</p>

              <input
                ref={inputRef}
                type="number"
                placeholder="0.00"
                value={classes === 'saver' || classes === 'planner' ? 
                  goal.saveTarget : 
                  goal.earnTarget
                }
                onChange={(e) => {
                  classes === 'saver' || classes === 'planner' ?
                    setGoal(cur => ({...cur, saveTarget: e.target.value})) : 
                    setGoal(cur => ({...cur, earnTarget: e.target.value}));
                }}
              />
            </div>

            {classes === 'planner' && (
              <div className="text-input">
                <p>Earn Target</p>

                <input
                  ref={inputRef}
                  type="number"
                  placeholder="0.00"
                  value={goal.earnTarget}
                  onChange={(e) => {
                    setGoal(cur => ({...cur, earnTarget: e.target.value}));
                  }}
                />
              </div>
            )}
            {classes !== 'planner' && (
              <Fragment>
                <div className="select-input">
                  <p>Period</p>
                  <select onChange={handlePeriod} value={goal.dueDate}>
                    {classes !== 'saver' && <option value="none" className="none">None</option>}
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                    <option value="year">Year</option>
                    <option value="set-date">Set date</option>
                  </select>
                </div>

                {dateInput && (
                  <div className="select-input">
                    <p>Due date</p>
                    <input type="date" onChange={handlePeriod} className="set-date"/>
                  </div>
                )}
              </Fragment>
            )}
          </div>

          {classes === 'planner' && <div className="start-amount-input earn-target">
            <div className="select-input">
              <p>Period</p>
              <select onChange={handlePeriod}>
                <option value="" className="none">None</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
                <option value="year">Year</option>
                <option value="set-date">Set date</option>
              </select>
            </div>

            {dateInput && (
              <div className="select-input">
                <p>Due date</p>
                <input type="date" onChange={handlePeriod} className="set-date"/>
              </div>
            )}
          </div>}
        </div>

        <div className="text-input">
          <p>Challenge</p>
          <select onChange={(e) => {
            setGoal(cur => ({...cur, challenge: e.target.value}));
          }}>
            <option value="">None</option>

            {classes === 'saver' && (
              <Fragment>
                <option value="chall-1">Easy - Spend less than 10% of the target!</option>
                <option value="chall-2">Medium - Spend less than 30% of the target!</option>
                <option value="chall-3">Hard - Spend less than 50% of the target!</option>
              </Fragment>
            )}
            {classes === 'earner' && (
              <Fragment>
                <option value="chall-1">Easy - Reach the target before time is up!</option>
                <option value="chall-2">Medium - Beat your target by 10% before the period ends!</option>
                <option value="chall-3">Hard - Reach your target with only half of the period</option>
              </Fragment>
            )}
            {classes === 'planner' && (
              <Fragment>
                <option value="chall-1">Easy - Save more than spend! - Easy</option>
                <option value="chall-2">Medium - Earn as much as you spend!</option>
                <option value="chall-3">Hard - Earn 50% more than spend!</option>
              </Fragment>
            )}
          </select>
        </div>

        <button className="submit-form-btn" type="submit">
          Create
        </button>
      </form>
    </dialog>
  );
}
