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
  
    const sortedDate = [...displayTrans].sort(
      (a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf(),
    );
    const dateData = sortedDate.map((trans) => trans.date);
    const { unit, displayFormat, maxTicksLimit } = getTimeScale(dbTimeframe, dateData);

    if (sortedDate.length > 0) {
      const start = {
        x: dayjs(sortedDate[0].date).subtract(1, unit).toISOString(),
        y: 0,
        title: "Start",
      };
      incomeData.push({ ...start });
      expenseData.push({ ...start });
    }

    let runningIncome = 0;
    let runningExpense = 0;
    sortedDate.forEach((trans) => {
      const amount = Number(trans.amount);
      if (trans.type === 'income') runningIncome += amount;
      if (trans.type === 'expense') runningExpense += amount;

      const point = {
        x: trans.date,
        title: trans.note ?? trans.category,
      };
      incomeData.push({ ...point, y: runningIncome });
      expenseData.push({ ...point, y: runningExpense });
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
          tension: 0.3,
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
          mode: "index",
          intersect: false,
          callbacks: {
            title: (items) =>
              items.length
                ? dayjs(items[0].parsed.x).format("MMM D, YYYY h:mm A")
                : "",
            label: (ctx) =>
              `${ctx.dataset.label}: ${acc.currency}${money(ctx.parsed.y)}`,
            afterBody: (items) => {
              const note = items[0]?.raw.title;
              return note && note !== "Start" ? `Note: ${note}` : "";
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
          min: 0,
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
