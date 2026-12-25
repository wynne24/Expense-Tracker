import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import '../../styles/root.css'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement);

export function CompareBarChart({ accTotals }) {
  const labels = accTotals.map((acc) => acc.name);
  const income = accTotals.map((acc) => acc.income);
  const expense = accTotals.map((acc) => acc.expense);

  const barChartData = {
    labels,
    datasets: [
      {
        label: "Income",
        data: income,
        backgroundColor: 'rgb(119, 173, 119)',
        barThickness: 17,
      },
      {
        label: "Expense",
        data: expense,
        backgroundColor: 'rgb(190, 128, 128)',
        barThickness: 17,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 35,
      }
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return <Bar data={barChartData} options={barChartOptions}/>
}