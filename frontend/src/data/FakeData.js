// For practicing ChartJS

// LINE CHART DATA
const lineChartData = {
  // Labels is for Line X axis
  labels: ['yesterday', 'today', 'tomorrow'],
  // Datasets is for Line Y axis
  datasets: [
    {
      label: "Steps",
      data: [3000, 2000, 4000],
      borderColor: "white",
    },
  ],
}

// BAR CHART DATA
const barChartData = {
  labels: ['yesterday', 'today', 'tomorrow'],
  datasets: [
    {
      label: "Expense",
      data: [3000, 2000, 4000],
      backgroudColor: ["red", "blue", "green"],
      borderColor: "black",
      borderWidth: 1,
    },
  ],
}

// PIE CHARR DATA
const pieChartData = {
  labels: ['yesterday', 'today', 'tomorrow'],
  datasets: [
    {
      label: "Expense",
      data: [3000, 2000, 4000],
      backgroudColor: ["red", "blue", "green"],
      hoverOffset: 4,
    },
  ],
}