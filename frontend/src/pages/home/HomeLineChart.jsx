import { ChartLine } from 'lucide-react'
import { LineChart } from '../../components/charts/LineChart';

export function HomeLineChart({ theme, acc, transactions }) {
  return (
    <div className="db-line-chart">
      <div className="db-chart-header">
        <ChartLine />
        <p>Income vs Expense</p>
      </div>

      <div className="line-chart">
        <LineChart
          theme={theme}
          displayTrans={transactions}
          dbTimeframe={'all'}
          acc={acc}
        />
      </div>
    </div>
  );
}