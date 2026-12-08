let chart;

const renderChart = function (data) {
  const ctx = document.getElementById("exchangeChart");

  const labels = data.map((el) => el.date);

  const rates = data.map((el) => el.rate);

  if (chart) {
    chart.data.labels = labels;
    chart.data.datasets[0].data = rates;
    chart.update();
    return;
  }

  const gradient = ctx.getContext("2d").createLinearGradient(0, 0, 0, 300);

  gradient.addColorStop(0, "rgba(190, 255, 40, 0.5)");
  gradient.addColorStop(1, "rgba(190, 255, 40, 0)");

  chart = new Chart(ctx, {
    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          data: rates,

          borderColor: "#c4ff36",
          backgroundColor: gradient,

          borderWidth: 2,
          fill: true,

          tension: 0.3,

          pointRadius: 0,
          pointHoverRadius: 5,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },
      },

      scales: {
        x: {
          grid: {
            display: false,
          },

          ticks: {
            color: "#ffffff",
            autoSkip: true,
            maxTicksLimit: 7,
          },
        },

        y: {
          grid: {
            color: "rgba(0, 0, 0, 0.27)",
          },

          ticks: {
            color: "#ffffff",
          },
        },
      },
    },
  });
};

export default { renderChart };
