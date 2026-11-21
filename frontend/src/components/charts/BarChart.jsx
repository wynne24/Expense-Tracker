import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import '../../assets/root.css'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement);

export function BarChart({ chartType, goalCompleted, goalFailed }) {
  const borderColor = chartType ? '#96ff7e' : '#ff8181';

  const saverCompleted = goalCompleted.filter(goal => goal.class === 'saver').length;
  const earnerCompleted = goalCompleted.filter(goal => goal.class === 'earner').length;
  const plannerCompleted = goalCompleted.filter(goal => goal.class === 'planner').length;

  const saverFailed = goalFailed.filter(goal => goal.class === 'saver').length;
  const earnerFailed = goalFailed.filter(goal => goal.class === 'earner').length;
  const plannerFailed = goalFailed.filter(goal => goal.class === 'planner').length;

  const barChartData = {
    labels: ["Saver", "Earner", "Planner"],
    datasets: [
      {
        data: [
          chartType ? saverCompleted : saverFailed, 
          chartType ? earnerCompleted : earnerFailed, 
          chartType ? plannerCompleted : plannerFailed,
        ],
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