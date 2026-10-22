import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import '../assets/root.css'

// 1. Register required Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const styles = getComputedStyle(document.documentElement);
const textColor = styles.getPropertyValue('--text-primary').trim();

export function ExpensePieChart({ transactions = [] }) {
  
  // 2. Calculate category totals dynamically from your transaction data
  const categoryTotals = transactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  // 3. Extract labels and data arrays for the chart
  const labels = Object.keys(categoryTotals);
  const dataValues = Object.values(categoryTotals);

  // Fallback data if transactions array is empty
  const chartData = {
    labels: labels.length > 0 ? labels : ['Food', 'Transport', 'Shopping'],
    datasets: [
      {
        label: 'Expenses ($)',
        data: dataValues.length > 0 ? dataValues : [269, 75, 120],
        backgroundColor: [
          '#ef4444', // Red
          '#3b82f6', // Blue
          '#10b981', // Green
          '#f59e0b', // Yellow
          '#8b5cf6'  // Purple
        ],
        borderWidth: 2,
        borderColor: textColor,
        hoverOffset: 20,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            family: 'Inter',
            size: 12,
          },
          padding: 20,
        },
      },
      title: {
        display: true,
        text: "This is Donut Chart"
      },
    },
  };

  return (
    <div>
      <div className="chart-container" style={{ position: 'relative', height: '280px', width: '100%' }}>
        <Doughnut data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}