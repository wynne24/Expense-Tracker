import './Timeframe.css'

export function Timeframe({ timeframe, setTimeframe }) {
  return (
    <select
      className="timeframes"
      value={timeframe}
      onChange={(e) => setTimeframe(e.target.value)}
    >
      <option value="day">Day</option>
      <option value="week">Week</option>
      <option value="month">Month</option>
      <option value="year">Year</option>
      <option value="all">All</option>
    </select>
  );
}