import { useState } from 'react';
import { Trophy, Ghost } from 'lucide-react';
import { BarChart } from '../../components/charts/BarChart.jsx';
import './GoalChart.css'

// Column chart for saver earner or planner - is the plan of save and earn more than 1 month period
export function GoalChart() {
  const [chartType, setChartType] = useState('completed');

  const handleChartTypeChange = () => {
    chartType === 'completed' ? setChartType('failed') : setChartType('completed');
  }

  return (
    <div className="list-container">
      
      <div className="bar-chart">
        <div className="chart-header">
          <button 
            style={{backgroundColor: chartType === 'completed' ? '#72c060' : '#f75555'}}
            className="trans-type bar-trans-type" 
            onClick={handleChartTypeChange}
            type="button"
            >
            {chartType === 'completed' ? <Trophy /> : <Ghost />}
          </button>
          <p>{chartType === 'completed' ? 'Completed Goals' : 'Failed Goals'} Chart</p>
        </div>

        <div className="bar-container">
          <div className="bar">
            <BarChart
              chartType={chartType}
            />
          </div>
        </div>
      </div>
    </div>
  );
}