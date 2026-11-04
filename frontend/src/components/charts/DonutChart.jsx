import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import '../../assets/root.css'

ChartJS.register(ArcElement, Tooltip, Legend);

export function DonutChart({ expenseTrans, accounts, theme, curAccountIndex }) {

  const
  labels = Object.keys(expenseTrans),
  data = Object.values(expenseTrans).map(tran => tran.total),
  backgroundColor = Object.values(expenseTrans).map(tran => tran.color);

  const textSecondary = theme === 'light' ? '#00000099' : '#ffffff99';

  const donutChartData = {
    labels,
    datasets: [
      {
        label: ` Expenses (${accounts[curAccountIndex]?.currency})`,
        data,
        backgroundColor,
        borderWidth: 2,
        borderColor: textSecondary,
        hoverOffset: 16,
      },
    ],
  };

  const donutChartOption = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 35,
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: textSecondary,
          font: {
            family: 'Inter',
            size: 12,
          },
          padding: 20,
        },
      },
    },
  };

  return <Doughnut data={donutChartData} options={donutChartOption} />;
}