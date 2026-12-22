// Showcase tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", isSelected ? "true" : "false");
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${target}`);
    });
  });
});

// Project filter buttons
document.querySelectorAll(".filter-bar .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-bar .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const match = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Copy DAX snippet
const copyDaxBtn = document.getElementById("copyDaxBtn");
if (copyDaxBtn) {
  copyDaxBtn.addEventListener("click", () => {
    const code = document.getElementById("daxCode").innerText;
    navigator.clipboard?.writeText(code).then(() => {
      copyDaxBtn.textContent = "Copied";
      setTimeout(() => {
        copyDaxBtn.textContent = "Copy code";
      }, 1600);
    });
  });
}

// Chart.js visual (clean light styling)
const chartCanvas = document.getElementById("projectChart");
let chartInstance = null;

const CHARTS = {
  fca: {
    title: "FCA Consumer Duty Warehouse Scope",
    sub: "Verified build counts from github.com/PrakharCodee/FCA-Consumer-Duty",
    labels: ["dbt Models", "Automated Tests", "UK Banks", "Ref Seeds", "Layers", "MC Draws (x100)"],
    data: [22, 103, 9, 6, 4, 20],
    colors: ["#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#1e40af"],
  },
  carbon: {
    title: "GB Electricity Carbon Scheduling (35.35% CO2 Reduction)",
    sub: "17,520 half-hourly UK NESO grid records across 361 complete days",
    labels: ["17:00 UTC Baseline (%)", "Scheduled Start (%)", "Lower CI (7-day)", "Upper CI (7-day)"],
    data: [100, 64.65, 31.51, 39.0],
    colors: ["#9ca3af", "#1d4ed8", "#3b82f6", "#60a5fa"],
  },
};

function renderChart(mode) {
  const cfg = CHARTS[mode];
  document.getElementById("chartTitle").textContent = cfg.title;
  document.getElementById("chartSub").textContent = cfg.sub;
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels: cfg.labels,
      datasets: [
        {
          data: cfg.data,
          backgroundColor: cfg.colors,
          borderRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 400 },
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          ticks: { color: "#4b5563", font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          ticks: { color: "#4b5563", font: { size: 11 } },
          grid: { color: "#e5e7eb" },
        },
      },
    },
  });
}

if (chartCanvas && typeof Chart !== "undefined") {
  renderChart("fca");
}

document.querySelectorAll(".toggle-group .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle-group .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderChart(btn.dataset.chart);
  });
});
