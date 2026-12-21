import { ChartLine } from 'lucide-react'
import { LineChart } from '../../components/charts/LineChart';
import { money } from '../../utils/format';
import './HomeCharts.css'

export function HomeLineChart({ theme, acc, transactions, totalInitialBalance, totalNetworth }) {
  const growth = (totalNetworth - totalInitialBalance) || 0;
  const growthPercent =
    ((totalNetworth - totalInitialBalance) / totalInitialBalance) * 100 || 0;

  return (
    <div className="home-line-chart">
      <div className="home-chart-header">
        <ChartLine />
        <div>
          <p>Overall Growth</p>
          <p className='num' style={{ color: growthPercent >= 0 ? "var(--up)" : "var(--down)"}}>
            {growth > 0 ? "+" : growth === 0 ? "" : "-"}{acc.currency}{money(Math.abs(growth))}
          </p>
          <p style={{color: "var(--text-disabled)", fontWeight: "500"}}>|</p>
          <p 
            className='num'
            style={{ color: growthPercent >= 0 ? "var(--up)" : "var(--down)"}}
          >
            {growthPercent > 0 ? "+" : growth === 0 ? "" : "-"}{money(Math.abs(growthPercent).toFixed(2))}%
          </p>
        </div>
      </div>

      <div className="line-chart home-line">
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