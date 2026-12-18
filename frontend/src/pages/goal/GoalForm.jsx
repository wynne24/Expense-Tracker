import { useState, useRef, Fragment } from "react";
import { NumericFormat } from 'react-number-format'
import { X } from 'lucide-react'
import { getIcon, classIcons } from '../../assets/Icons'
import { idToName } from "../../utils/format";
import { getDateDiff, getPeriodEndDate } from "../../utils/get";
import dayjs from "dayjs";
import './GoalForm.css'
 
const newGoal = {
  name: 'New Goal',
  affectedBy: 'all',
  dueDate: getPeriodEndDate(7),
  class: 'saver',
  challenge: 'none',
};

export function GoalForm({ dialogRef, accounts, addGoal, goals, setCurGoalId }) {
  const [goal, setGoal] = useState(newGoal);
  const [classes, setClasses] = useState('saver');
  const [dateInput, setDateInput] = useState(false);
  const [period, setPeriod] = useState('week');

  const inputRef = useRef(null);

  const activeGoals = goals ? goals.filter((g) => g.status === 'active') : [];

  const closeGoalForm = () => {
    dialogRef.current.close();
  }

  const handlePeriod = (e) => {
    let val = e.target.value;

    if (val === 'set-date') {
      setDateInput(true);
      setPeriod(val);
      return;
    }
    
    setDateInput(false);
    
    let dueDate = '';
    switch (val) {
      case 'week':
        dueDate = getPeriodEndDate(7);
        break;
      case 'month':
        dueDate = getPeriodEndDate(30);
        break;
      case 'year':
        dueDate = getPeriodEndDate(365);
        break;
    }
    
    setPeriod(val);
    setGoal(cur => ({...cur, dueDate}));
  }

  const handleClassChange = (e) => {
    const val = e.target.id;

    setGoal(cur => ({
      ...cur, 
      class: val, 
      dueDate: val === 'saver' ? getPeriodEndDate(7) : ''}));
    setClasses(val);
    setPeriod(val === 'saver' ? 'week' : 'none');
    setDateInput(false);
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
    if (!activeGoals) setCurGoalId(goal.id)
    closeGoalForm();
    setGoal({...newGoal, dueDate: getPeriodEndDate(7)});
    setClasses('saver');
    setDateInput(false);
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
          {classes === 'saver' && <p className="class-tips">Spend less than the target until end of period.</p>}
          {classes === 'earner' && <p className="class-tips">Reach your target within the period.</p>}
          {classes === 'planner' && <p className="class-tips">Spend less than the "Save Target" until the end of period,
            and earn until you reach your "Earn Target" before the time ends.</p>}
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
                {accounts ? accounts.map((acc) => {
                  return <option key={acc.id} value={acc.id}>{acc.name}</option>
                }) : ""}
              </select>
            </div>
          </div>

          <div className="start-amount-input">
            <div className="text-input">
              <p>{classes === 'planner' ? 'Save Target' : 'Target'}</p>

              <NumericFormat
                getInputRef={inputRef}
                thousandSeparator=","
                decimalScale={2}
                allowNegative={false}
                placeholder="0.00"
                value={classes === 'saver' || classes === 'planner' ? 
                  goal.saveTarget : 
                  goal.earnTarget
                }
                onValueChange={(e) => {
                  classes === 'saver' || classes === 'planner' ?
                    setGoal(cur => ({...cur, saveTarget: e.floatValue ?? 0})) 
                    : 
                    setGoal(cur => ({...cur, earnTarget: e.floatValue ?? 0}));
                }}
              />
            </div>

            {classes === 'planner' && (
              <div className="text-input">
                <p>Earn Target</p>

                <NumericFormat
                  getInputRef={inputRef}
                  thousandSeparator=","
                  decimalScale={2}
                  allowNegative={false}
                  placeholder="0.00"
                  value={goal.earnTarget}
                  onValueChange={(e) => {
                    setGoal(cur => ({...cur, earnTarget: e.floatValue ?? 0}));
                  }}
                />
              </div>
            )}
            {classes !== 'planner' && (
              <Fragment>
                <div className="select-input">
                  <p>Period</p>
                  <select onChange={handlePeriod} value={period}>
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
                    <input type="date" onChange={e => setGoal(cur => ({...cur, dueDate: e.target.value}))} className="set-date"/>
                  </div>
                )}
              </Fragment>
            )}
          </div>

          {classes === 'planner' && <div className="start-amount-input earn-target">
            <div className="select-input">
              <p>Period</p>
              <select onChange={handlePeriod} value={period}>
                <option value="none" className="none">None</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
                <option value="year">Year</option>
                <option value="set-date">Set date</option>
              </select>
            </div>

            {dateInput && (
              <div className="select-input">
                <p>Due date</p>
                <input type="date" onChange={e => setGoal(cur => ({...cur, dueDate: e.target.value}))} className="set-date"/>
              </div>
            )}
          </div>}
        </div>

        <div className="text-input">
          <div className="texts-container">
            <p>Challenge</p>
            {/* <p className="sub">does not affect anything.</p> */}
          </div>
          <select onChange={(e) => {
            setGoal(cur => ({...cur, challenge: e.target.value}));
          }}>
            <option value="none">{classes === 'earner' && period === "none" ? "Set a period first" : "None"}</option>

            {classes === 'saver' && (
              <Fragment>
                <option value="easy">Easy - Spend less than 10% of the target!</option>
                <option value="medium">Medium - Spend less than 30% of the target!</option>
                <option value="hard">Hard - Spend less than 50% of the target!</option>
              </Fragment>
            )}
            {classes === 'earner' && period !== "none" && (
              <Fragment>
                {(period !== "set-date" || getDateDiff(dayjs(), goal.dueDate) > 7) && (
                  <option value="easy">Easy - Reach the target 1 day before time is up!</option>
                )}
                {(period !== "week" && period !== "set-date" || getDateDiff(dayjs(), goal.dueDate) > 30) && (
                  <option value="medium">Medium - Reach the target 1 week before time is up!</option>
                )}
                {(period !== "week" && period !== "month" && period !== "set-date" || getDateDiff(dayjs(), goal.dueDate) > 60) && (
                  <option value="hard">Hard - Reach your target 1 month before time is up!</option>
                )}
              </Fragment>
            )}
            {classes === 'planner' && (
              <Fragment>
                <option value="easy">Easy - Earn 10% more than spend!</option>
                <option value="medium">Medium - Earn 30% more than spend!</option>
                <option value="hard">Hard - Earn 50% more than spend!</option>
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
