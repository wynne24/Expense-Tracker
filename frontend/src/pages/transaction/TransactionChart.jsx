import { ExpenseDonutChart } from "../../components/Chart.jsx";
import { idToName } from "../../utils/format";
import { getColor } from "../../utils/get";
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useState } from "react";
import "./TransactionChart.css";

export function TransactionChart({ transactions, accounts, theme }) {
  const [chartType, setChartType] = useState(true);

  const expenseTrans = transactions
    .filter((trans) => trans.type === "expense")
    .reduce((acc, trans) => {
      const name = idToName(trans.category);

      if (!acc[name]) {
        acc[name] = { total: 0, color: getColor(trans.type, trans.category) };
      }

      acc[name].total += trans.amount;
      return acc;
    }, {});

    const handleChartTypeChange = () => {
      chartType ? setChartType(false) : setChartType(true);
    }

  return (
    <div className="list-container">
      <div className="donut-chart">
        <div className="chart-header">
          <button 
            style={{backgroundColor: chartType ? '#f75555' : '#72c060'}}
            className="trans-type" 
            onClick={handleChartTypeChange}
            type="button"
            >
            {chartType ? <TrendingDown /> : <TrendingUp />}
          </button>
          <p>{chartType ? 'Expense' : 'Income'} Chart</p>
        </div>

        <div className="donut-container">
          <div className="donut">
            <ExpenseDonutChart
              expenseTrans={expenseTrans}
              accounts={accounts}
              theme={theme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
