import { Scale } from 'lucide-react';
import { CompareBarChart } from '../../components/charts/CompareBarChart.jsx';
import './HomeCharts.css'

export function HomeCompareChart({ accTotals }) {
  return (
    <div className="home-bar-chart home-compare-chart">
      <div className="home-chart-header">
        <Scale />
        <div>
          <p>Income vs Expense</p>
        </div>
      </div>

      <div className='home-compare-container'>
        <div className="home-compare">
          <CompareBarChart
            accTotals={accTotals}
          />
        </div>
      </div>
    </div>
  );
}