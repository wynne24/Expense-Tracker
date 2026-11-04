import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import '../../assets/root.css'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement);

export function BarChart({ chartType }) {
  const borderColor = chartType === 'completed' ? '#96ff7e' : '#ff8181';

  const barChartData = {
    labels: ["Saver", "Earner", "Planner"],
    datasets: [
      {
        label: "Completed",
        data: [8, 2, 1],
        backgroundColor: ['#5f98f5', '#8e63f3', '#ea7edd'],
        borderWidth: 3,
        borderColor,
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