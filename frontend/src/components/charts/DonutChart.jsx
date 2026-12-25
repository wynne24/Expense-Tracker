import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { idToName } from '../../utils/format';
import { getColor } from '../../utils/get';
import '../../styles/root.css'

ChartJS.register(ArcElement, Tooltip, Legend);

export function DonutChart({ transactions, theme }) {
  const displayTrans = transactions
    .reduce((acc, trans) => {
      const name = idToName(trans.category);

      if (!acc[name]) {
        acc[name] = { total: 0, color: getColor(trans.type, trans.category) };
      }

      acc[name].total += trans.amount;
      return acc;
    }, {});

  const
  labels = Object.keys(displayTrans),
  data = Object.values(displayTrans).map(tran => tran.total),
  backgroundColor = Object.values(displayTrans).map(tran => tran.color);

  const textSecondary = theme === 'light' ? '#00000099' : '#ffffff99';

  const donutChartData = {
    labels,
    datasets: [
      {
        label: ' Total',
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