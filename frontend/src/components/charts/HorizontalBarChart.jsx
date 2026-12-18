import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { idToName } from '../../utils/format';
import { getColor } from '../../utils/get';
import '../../assets/root.css'

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement);

export function HorizontalBarChart({ transactions }) {
  const displayTrans = [...transactions].sort((a, b) => a.amount - b.amount)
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

  const barChartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor,
        borderWidth: 0,
        // barThickness: 12,
        categoryPercentage: 0.8,
      },
    ],
  };

  const barChartOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 15,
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