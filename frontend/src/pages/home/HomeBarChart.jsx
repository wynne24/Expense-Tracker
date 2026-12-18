import { ChartBarBig } from 'lucide-react';
import { HorizontalBarChart } from '../../components/charts/HorizontalBarChart.jsx';
import './HomeCharts.css'

export function HomeBarChart({ transactions }) {

  return (
    <div className="home-bar-chart">
      <div className="home-chart-header">
        <ChartBarBig />
        <div>
          <p>Sorted by Categories</p>
        </div>
      </div>

      <div className="home-bar">
        <HorizontalBarChart
          transactions={transactions}
        />
      </div>
    </div>
  );
}