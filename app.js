// =========================================================================
// 1. Top Laser Scroll Progress Bar
// =========================================================================
const progressEl = document.getElementById("scrollProgress");
window.addEventListener(
  "scroll",
  () => {
    if (!progressEl) return;
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    progressEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  },
  { passive: true }
);

// =========================================================================
// 2. Cursor Spotlight Glow + Subtle 3D Micro-Tilt on Bento Cards
// =========================================================================
document.querySelectorAll(".bento-card").forEach((card) => {
  const isTiltable = card.classList.contains("metric-tile") || card.classList.contains("project-card");
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    if (isTiltable) {
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    }
  });
  card.addEventListener("mouseleave", () => {
    if (isTiltable) {
      card.style.transform = "";
    }
  });
});

// =========================================================================
// 3. Hacker Scramble / Matrix-Decrypt Text Effect on Hero Terminal Eyebrow
// =========================================================================
const eyebrow = document.querySelector(".terminal-eyebrow");
if (eyebrow) {
  const finalText = eyebrow.textContent.trim();
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*<>/_";
  let frame = 0;
  const totalFrames = 26;
  const timer = setInterval(() => {
    frame++;
    const revealCount = Math.floor((frame / totalFrames) * finalText.length);
    let out = "";
    for (let i = 0; i < finalText.length; i++) {
      if (i < revealCount || finalText[i] === " ") {
        out += finalText[i];
      } else {
        out += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    eyebrow.textContent = out;
    if (frame >= totalFrames) {
      eyebrow.textContent = finalText;
      clearInterval(timer);
    }
  }, 28);
}

// =========================================================================
// 4. Staggered Scroll-Reveal (Blur-to-Sharp Glide)
// =========================================================================
const revealTargets = document.querySelectorAll(
  ".hero-main, .metric-tile, .section-head, .terminal-window, .project-card, .exp-card, .edu-card, .stack-card, .footer-cta"
);
revealTargets.forEach((el, idx) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${Math.min((idx % 4) * 75, 225)}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
);
revealTargets.forEach((el) => revealObserver.observe(el));

// =========================================================================
// 5. Animated Metric Count-Up on Hero KPI Tiles
// =========================================================================
function animateMetricTile(el) {
  const raw = el.textContent.trim();
  if (raw.includes("$3M")) return; // keep currency range crisp
  const m = raw.match(/^([+-]?)(\d+)(.*)$/);
  if (!m) return;
  const prefix = m[1];
  const target = parseInt(m[2], 10);
  const suffix = m[3];
  const duration = 950;
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(eased * target);
    el.textContent = `${prefix}${val}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const metricObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateMetricTile(entry.target);
        metricObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
document.querySelectorAll(".metric-val").forEach((el) => metricObserver.observe(el));

// =========================================================================
// 6. Interactive Terminal Tabs
// =========================================================================
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabBtns.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${target}`);
    });
  });
});

// =========================================================================
// 7. Interactive Chart.js Flagship Visual (100% Real Verified Project Metrics)
// =========================================================================
const ctx = document.getElementById("flagshipChart");
let flagshipChart = null;

const CHART_CONFIGS = {
  fca: {
    title: "FCA Consumer Duty Engine — Verified Warehouse & QA Scope",
    sub: "Real build components in github.com/PrakharCodee/FCA-Consumer-Duty (PySpark → Snowflake → dbt → Power BI)",
    type: "bar",
    labels: ["dbt Models", "Automated Tests", "UK Banks Tracked", "Reference Seeds", "Data Layers", "MC Draws (×100)"],
    datasets: [
      {
        label: "Verified Build Count",
        data: [22, 103, 9, 6, 4, 20],
        backgroundColor: [
          "rgba(16, 185, 129, 0.78)",
          "rgba(56, 189, 248, 0.82)",
          "rgba(167, 139, 250, 0.78)",
          "rgba(245, 158, 11, 0.78)",
          "rgba(16, 185, 129, 0.65)",
          "rgba(56, 189, 248, 0.65)",
        ],
        borderColor: ["#10b981", "#38bdf8", "#a78bfa", "#f59e0b", "#10b981", "#38bdf8"],
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  },
  carbon: {
    title: "GB Electricity Carbon Scheduling — Verified 35.35% CO₂ Reduction",
    sub: "17,520 half-hourly UK NESO grid records (361 complete days · 7-day block bootstrap CI: 31.51% – 39.0%)",
    type: "bar",
    labels: ["17:00 UTC Baseline (%)", "Forecast-Scheduled Start (%)", "Lower CI Bound (7-day)", "Upper CI Bound (7-day)"],
    datasets: [
      {
        label: "Relative Emissions / Reduction (%)",
        data: [100, 64.65, 31.51, 39.0],
        backgroundColor: [
          "rgba(148, 163, 184, 0.45)",
          "rgba(16, 185, 129, 0.85)",
          "rgba(56, 189, 248, 0.75)",
          "rgba(167, 139, 250, 0.75)",
        ],
        borderColor: ["#94a3b8", "#10b981", "#38bdf8", "#a78bfa"],
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  },
};

function renderChart(mode) {
  const cfg = CHART_CONFIGS[mode];
  document.getElementById("chartMainTitle").textContent = cfg.title;
  document.getElementById("chartMainSub").textContent = cfg.sub;
  if (flagshipChart) flagshipChart.destroy();
  flagshipChart = new Chart(ctx, {
    type: cfg.type,
    data: { labels: cfg.labels, datasets: cfg.datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0c1220",
          borderColor: "rgba(56, 189, 248, 0.4)",
          borderWidth: 1,
          titleFont: { family: "JetBrains Mono" },
          bodyFont: { family: "Inter" },
        },
      },
      scales: {
        x: {
          ticks: { color: "#94a3b8", font: { family: "JetBrains Mono", size: 11 } },
          grid: { display: false },
        },
        y: {
          ticks: { color: "#94a3b8", font: { family: "JetBrains Mono", size: 11 } },
          grid: { color: "rgba(148, 163, 184, 0.1)" },
        },
      },
    },
  });
}

if (ctx && typeof Chart !== "undefined") {
  renderChart("fca");
}

document.querySelectorAll(".chart-toggle .pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chart-toggle .pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderChart(btn.dataset.chart);
  });
});

// Copy DAX Button
const copyDaxBtn = document.getElementById("copyDaxBtn");
if (copyDaxBtn) {
  copyDaxBtn.addEventListener("click", () => {
    const code = document.getElementById("daxCode").innerText;
    navigator.clipboard?.writeText(code).then(() => {
      copyDaxBtn.textContent = "Copied ✓";
      setTimeout(() => (copyDaxBtn.textContent = "Copy DAX"), 1800);
    });
  });
}

// Project Filter Pills
document.querySelectorAll(".filter-bar .pill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-bar .pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const cats = (card.dataset.cats || "").split(" ");
      card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
    });
  });
});

// Command Palette (Ctrl+K / Cmd+K)
const COMMANDS = [
  { label: "Jump to UK FCA Consumer Duty Showcase", tag: "#showcase", action: () => (location.hash = "#showcase") },
  { label: "Inspect Production DAX Measures", tag: "tab:dax", action: () => { location.hash = "#showcase"; document.querySelector('[data-tab="dax"]').click(); } },
  { label: "Inspect Star Schema & dbt Lineage", tag: "tab:schema", action: () => { location.hash = "#showcase"; document.querySelector('[data-tab="architecture"]').click(); } },
  { label: "View All 5 UK GitHub Projects", tag: "#projects", action: () => (location.hash = "#projects") },
  { label: "View Commercial Experience (Mu Sigma & Exeter)", tag: "#experience", action: () => (location.hash = "#experience") },
  { label: "Download 1-Page Upgraded CV (PDF)", tag: "cv.pdf", action: () => window.open("assets/Prakhar_Sharma_CV.pdf", "_blank") },
  { label: "Open GitHub (github.com/PrakharCodee)", tag: "external", action: () => window.open("https://github.com/PrakharCodee", "_blank") },
  { label: "Email Prakhar Sharma", tag: "mailto", action: () => (location.href = "mailto:prakharsharma.contact@gmail.com") },
];

const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

function renderCmds(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
  cmdList.innerHTML = "";
  filtered.forEach((c) => {
    const li = document.createElement("li");
    li.innerHTML = `${c.label} <span>${c.tag}</span>`;
    li.addEventListener("click", () => {
      c.action();
      closeCmd();
    });
    cmdList.appendChild(li);
  });
}

function openCmd() {
  cmdModal.classList.add("open");
  cmdModal.setAttribute("aria-hidden", "false");
  cmdInput.value = "";
  renderCmds("");
  setTimeout(() => cmdInput.focus(), 30);
}
function closeCmd() {
  cmdModal.classList.remove("open");
  cmdModal.setAttribute("aria-hidden", "true");
}

document.getElementById("openCmdPalette")?.addEventListener("click", openCmd);
cmdModal?.addEventListener("click", (e) => { if (e.target === cmdModal) closeCmd(); });
cmdInput?.addEventListener("input", (e) => renderCmds(e.target.value));
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdModal.classList.contains("open") ? closeCmd() : openCmd();
  } else if (e.key === "Escape") {
    closeCmd();
  }
});
