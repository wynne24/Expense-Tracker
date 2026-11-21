import { useState } from 'react';
import { Trophy, Ghost } from 'lucide-react';
import { BarChart } from '../../components/charts/BarChart.jsx';
import './GoalChart.css'

// Column chart for saver earner or planner - is the plan of save and earn more than 1 month period
export function GoalChart({ goalCompleted, goalFailed }) {
  const [chartType, setChartType] = useState(true);

  const handleChartTypeChange = () => {
    chartType ? setChartType(false) : setChartType(true);
  }

  return (
    <div className="list-container">
      
      <div className="bar-chart">
        <div className="chart-header">
          <button 
            style={{backgroundColor: chartType ? '#72c060' : '#f75555'}}
            className="trans-type bar-trans-type" 
            onClick={handleChartTypeChange}
            type="button"
            >
            {chartType ? <Trophy /> : <Ghost />}
          </button>
          <p>{chartType ? 'Completed Goals' : 'Failed Goals'} Chart</p>
        </div>

        <div className="bar-container">
          <div className="bar">
            <BarChart
              chartType={chartType}
              goalCompleted={goalCompleted}
              goalFailed={goalFailed}
            />
          </div>
        </div>
      </div>
    </div>
  );
}