import { DonutChart } from "../../components/charts/DonutChart.jsx";
import { idToName } from "../../utils/format";
import { getColor } from "../../utils/get";
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useState, memo } from "react";
import "./TransactionChart.css";

export const TransactionChart = memo(function TransactionChart({ transactions, theme, acc }) {
  const [chartType, setChartType] = useState('expense');

  const accTrans = [...transactions].filter((trans) => trans.accountId === acc.id);

  const expenseTrans = accTrans
    .filter((trans) => trans.type === chartType)
    .reduce((acc, trans) => {
      const name = idToName(trans.category);

      if (!acc[name]) {
        acc[name] = { total: 0, color: getColor(trans.type, trans.category) };
      }

      acc[name].total += trans.amount;
      return acc;
    }, {});

    const handleChartTypeChange = () => {
      chartType === 'expense' ? setChartType('income') : setChartType('expense');
    }

  return (
    <div className="donut-chart">
      <div className="chart-header">
        <button 
          style={{backgroundColor: chartType === 'expense' ? '#f75555' : '#72c060'}}
          className="trans-type" 
          onClick={handleChartTypeChange}
          type="button"
          >
          {chartType === 'expense' ? <TrendingDown /> : <TrendingUp />}
        </button>
        <p>{chartType === 'expense' ? 'Expense' : 'Income'} Chart</p>
      </div>

      <div className="donut-container">
        <div className="donut">
          <DonutChart
            expenseTrans={expenseTrans}
            theme={theme}
            chartType={chartType}
          />
        </div>
      </div>
    </div>
  );
});
