import {
  Chart as ChartJS,
  PointElement,
  TimeScale,
  CategoryScale,
  LinearScale,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import 'chartjs-adapter-date-fns';
import { useMemo } from 'react'
import "../../assets/root.css";
import { money } from '../../utils/format'
import dayjs from 'dayjs'

ChartJS.register(
  PointElement,
  TimeScale,
  CategoryScale,
  LinearScale,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
);

export function LineChart({ theme, displayTrans, dbTimeframe, acc }) {
  const textSecondary = theme === 'light' ? '#00000099' : '#ffffff99';

  const getTimeScale = (timeframe, timestamp) => {
    switch (timeframe) {
      case 'day':
        return {unit: 'hour', displayFormat: 'HH:mm', maxTicksLimit: 12};
      case 'week':
        return {unit: 'day', displayFormat: 'EEE dd', maxTicksLimit: 7};
      case 'month':
        return {unit: 'day', displayFormat: 'dd', maxTicksLimit: 12};
      case 'year':
        return {unit: 'month', displayFormat: 'MMM', maxTicksLimit: 12};
      case 'all':
      default: {
        if (timestamp.length >= 2) {
          const times = timestamp
            .map((d) => dayjs(d).valueOf())
            .sort((a, b) => a - b);

          if (times.length >= 2) {
            const spanDays = (times[times.length - 1] - times[0]) / (1000 * 60 * 60 * 24);
            if (spanDays <= 1) return { unit: 'hour', displayFormat: 'HH:mm', maxTicksLimit: 12 };
            if (spanDays <= 45) return { unit: 'day', displayFormat: 'MMM dd', maxTicksLimit: 12 };
            if (spanDays <= 730) return { unit: 'month', displayFormat: 'MMM yy', maxTicksLimit: 12 };
            return { unit: 'year', displayFormat: 'yyyy', maxTicksLimit: 10 };
          }
        }
        return { unit: 'month', displayFormat: 'MMM yy', maxTicksLimit: 12 };
      }
    }
  }

  const { lineChartData, lineChartOptions } = useMemo(() => {
    const incomeData = [];
    const expenseData = [];
    const dateData = [];
  
    const sortedDate = [...displayTrans].sort(
      (a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf(),
    );
  
    sortedDate.forEach((trans) => {
      const point = {
        x: trans.date,
        y: Number(trans.amount),
        title: trans.note ?? trans.category,
      };
      if (trans.type === 'income') incomeData.push(point);
      if (trans.type === 'expense') expenseData.push(point);
      dateData.push(trans.date);
    });
    
    const data = {
      datasets: [
        {
          label: "Income",
          data: incomeData,
          borderColor: "rgb(119, 173, 119)",
          backgroundColor: "rgba(119, 173, 119, 0.2)",
        },
        {
          label: "Expense",
          data: expenseData,
          borderColor: "rgb(190, 128, 128)",
          backgroundColor: "rgba(190, 128, 128, 0.2)",
        },
      ],
    };
  
    const { unit, displayFormat, maxTicksLimit } = getTimeScale(dbTimeframe, dateData)

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false,
      },
      datasets: {
        line: {
          fill: true,
          pointRadius: 3,
          tension: 0.2,
          // cubicInterpolationMode: 'monotone',
        },
      },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: textSecondary,
            font: {
              family: "Inter",
              size: 12,
            },
            padding: 20,
          },
        },
        tooltip: {
          callbacks: {
            title: (items) => {
              const raw = items[0]?.raw;
              return `${raw.title}: ${acc.currency}${money(raw.y)}`
            },
            label: (ctx) => {
              const timeLabel = dayjs(ctx.raw.x).format('HH:mm');
              return ` ${ctx.dataset.label}: ${timeLabel}`;
            },
          },
        },
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit,
            displayFormats: {
              [unit]: displayFormat,
            },
          },
          ticks: {
            autoSkip: true,
            maxTicksLimit,
          },
        },
        y: {
          beginAtZero: true,
          ticks: {
            callback: (val) => Number(val).toLocaleString('en-US'),
          },
        },
      },
    };
    
    return { lineChartData: data, lineChartOptions: options}
  }, [displayTrans, dbTimeframe, theme]);

  return <Line data={lineChartData} options={lineChartOptions} />;
}
