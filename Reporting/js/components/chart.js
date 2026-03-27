import { fetchApi } from "../api.js";
import { graphs } from "../state.js";

export const chart_data = async () => {
  showZoneSkeleton()
  const data = await fetchApi("graphs");
  Object.assign(graphs, data);
  present_data();
};

function present_data() {
  if (!graphs || !Object.keys(graphs).length) return;

  const { interval, triage, Zone, Doctor } = graphs.AccidentEmergency;

  const card = document.querySelectorAll(".chart-card");
let canves = ["interval-chat","zone-chat","patient-chat","doctor-chart"]
card.forEach((e,i) => {
  e.innerHTML = `
    <canvas id=${canves[i]} ></canvas>
  `;
});

  create_chart("interval-chat", interval);
  create_chart("zone-chat", Zone);
  create_chart("patient-chat", triage);
  create_chart("doctor-chart", Doctor);
}

function create_chart(canvasid, chart_data) {
  const key = Object.keys(chart_data)[0];
  const data = chart_data[key];

  const canvas = document.getElementById(canvasid);
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const greenGradient = ctx.createLinearGradient(0, 0, 0, 300);
  greenGradient.addColorStop(0, "rgba(80,200,120,0.4)");
  greenGradient.addColorStop(1, "rgba(80,200,120,0)");

  const purpleGradient = ctx.createLinearGradient(0, 0, 0, 300);
  purpleGradient.addColorStop(0, "rgba(153,102,255,0.4)");
  purpleGradient.addColorStop(1, "rgba(153,102,255,0)");

  const labels = (data.x || []).map((label) => {
    const short = label.split(" ")[0];
    return short.length > 6 ? short.slice(0, 6) + "…" : short;
  });

  if (key === "barline-1") {
    const isDoctorChart = canvasid === "doctor-chart";

    new Chart(ctx, {
      data: {
        labels,
        datasets: [
          {
            type: "bar",
            label: data.y[0].name,
            data: data.y[0].data,
            backgroundColor: isDoctorChart
              ? "rgba(153,102,255,0.6)"
              : "#b7e4c7",
            borderRadius: 12,
            barThickness: 14,
          },
          {
            type: "line",
            label: data.y[1].name,
            data: data.y[1].data,
            borderColor: isDoctorChart ? "#7b2cbf" : "#40916c",
            backgroundColor: isDoctorChart ? purpleGradient : greenGradient,
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: isDoctorChart ? "#7b2cbf" : "#40916c",
          },
        ],
      },

      options: {
        ...getCommonOptions(data.title, data.x),

        plugins: {
          ...getCommonOptions(data.title, data.x).plugins,

          ...(isDoctorChart && {
            datalabels: {
              anchor: "end",
              align: "top",
              color: "#555",
              font: { size: 10 },
              formatter: (value) => formatTime(value),
            },

            annotation: {
              annotations: {
                kpiLine: {
                  type: "line",
                  yMin: 3600,
                  yMax: 3600,
                  borderColor: "green",
                  borderWidth: 1,
                  borderDash: [5, 5],
                  label: {
                    content: "KPI: 01:00",
                    enabled: true,
                    position: "end",
                    color: "green",
                  },
                },
              },
            },
          }),
        },
      },

      plugins: isDoctorChart ? [ChartDataLabels] : [],
    });

    return;
  }

  if (key === "barpie-1") {
    new Chart(ctx, {
      data: {
        labels: data.bar.x,
        datasets: [
          {
            type: "bar",
            label: data.bar.y[0].name,
            data: data.bar.y[0].data,
            backgroundColor: "#b7e4c7",
            borderRadius: 8,
            barThickness: 14,
          },
          {
            type: "line",
            label: data.bar.y[1].name,
            data: data.bar.y[1].data,
            borderColor: "#40916c",
            backgroundColor: greenGradient,
            tension: 0.4,
            fill: true,
            pointRadius: 2,
          },
        ],
      },
      options: getCommonOptions(data.title, data.bar.x),
    });

    return;
  }

  if (key === "comparison-1") {
    const datasets = data.y.map((item, index) => ({
      type: item.type === "column" ? "bar" : "line",
      label: item.name,
      data: item.data,

      backgroundColor:
        item.type === "column"
          ? index % 2 === 0
            ? "#b7e4c7"
            : "#ffc8dd"
          : index % 2 === 0
            ? greenGradient
            : purpleGradient,

      borderColor:
        item.type === "column"
          ? "#95d5b2"
          : index % 2 === 0
            ? "#40916c"
            : "#7b2cbf",

      barThickness: 12,
      tension: 0.4,
      fill: item.type !== "column",
      pointRadius: item.type === "column" ? 0 : 2,
    }));

    new Chart(ctx, {
      data: {
        labels,
        datasets,
      },
      options: getCommonOptions(data.title, data.x),
    });
  }
}

function getCommonOptions(titleText, originalLabels) {
  return {
    responsive: true,
    maintainAspectRatio: false,

    layout: { padding: 0 },

    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 10,
          font: { size: 10 },
          color: "#555",
        },
      },

      title: {
        display: true,
        text: titleText,
        align: "start",
        color: "#333",
        font: {
          size: 14,
          weight: "600",
        },
      },

      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#333",
        bodyColor: "#555",
        borderColor: "#eee",
        borderWidth: 1,
        callbacks: {
          title: (ctx) => originalLabels[ctx[0].dataIndex],
        },
      },
    },

    scales: {
      x: {
        grid: { display: false },
        ticks: {
          autoSkip: true,
          maxTicksLimit: 4,
          color: "#777",
          font: { size: 10 },
        },
      },

      y: {
        beginAtZero: true,
        grid: { color: "#f1f1f1" },
        ticks: {
          color: "#999",
          font: { size: 10 },
        },
      },
    },
  };
}

function formatTime(value) {
  if (!value) return "00:00";

  const min = Math.floor(value / 60);
  const sec = value % 60;

  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}


function showZoneSkeleton() {
  const card = document.querySelectorAll(".chart-card");

card.forEach((e) => {
  e.innerHTML = `
    <div class="skeleton" style="height:23%; width:100%; margin:3px"></div>
    <div class="skeleton" style="height:23%; width:100%; margin:3px"></div>
    <div class="skeleton" style="height:23%; width:100%; margin:3px"></div>
    <div class="skeleton" style="height:23%; width:100%; margin:3px"></div>
  `;
});
}