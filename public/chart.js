const shortDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const fullDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const price = 10;
const ticketCounts = [3, 8, 5, 14, 9, 18, 12];
const priorCounts = [2, 5, 4, 8, 6, 10, 8];
let selectedDay = 6;
let mode = "daily";
let hoverDay = null;
function revenueSeries(counts, cumulative) {
  let runningTotal = 0;
  return counts.map(count => {
    const revenue = count * price;
    runningTotal += revenue;
    return cumulative ? runningTotal : revenue;
  });
}
function curve(values, maximum) {
  const points = values.map((value, i) => ({x: i * 100, y: 100 * (1 - value / maximum)}));
  return points.reduce((path, point, i) => {
    if (!i) return `M0 ${point.y}`;
    const previous = points[i - 1];
    return `${path} C${previous.x + 42} ${previous.y},${point.x - 42} ${point.y},${point.x} ${point.y}`;
  }, "");
}
function chartPanel() {
  return `<section class="panel lab" aria-labelledby="lab-title">
    <div class="panel-head lab-head">
      <div><h2 id="lab-title">Revenue lab</h2><p class="note">Sample ticket sales at a student show</p></div>
      <div class="segmented" role="group" aria-label="Revenue view">
        <button type="button" data-mode="daily">Daily</button><button type="button" data-mode="cumulative">Cumulative</button>
      </div>
    </div>
    <div class="chart-summary"><div><output class="amount" id="total"></output><span class="amount-caption" id="amount-caption"></span></div>
      <div class="legend"><span><i></i>This week</span><span><i></i>Last week</span></div>
    </div>
    <div class="graph">
      <div class="y-axis" aria-hidden="true"></div>
      <div class="plot" id="plot" role="img" aria-label="Sample ticket revenue">
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b6deac" stop-opacity=".28"/><stop offset="100%" stop-color="#aecf9e" stop-opacity=".015"/></linearGradient></defs>
          <g class="plot-grid"><path d="M0 0H600 M0 33.33H600 M0 66.67H600 M0 100H600"/></g>
          <path class="plot-area"/><path class="comparison-line"/><path class="current-line"/>
        </svg>
        <div class="crosshair" aria-hidden="true"><span class="plot-dot"></span><span class="plot-tip"></span></div>
      </div>
      <div class="x-axis" role="group" aria-label="Select a day to explore">${shortDays.map((d, i) => `<button type="button" data-chart-day="${i}" aria-label="Explore ${fullDays[i]}">${d}</button>`).join("")}</div>
    </div>
    <div class="lab-control">
      <div class="range-label"><label for="tickets" id="tickets-label">Tickets sold</label><output id="ticket-count" for="tickets"></output></div>
      <input type="range" id="tickets" min="0" max="24" step="1" value="${ticketCounts[selectedDay]}">
    </div>
  </section>`;
}
function displayChart(panel) {
  const cumulative = mode === "cumulative";
  const values = revenueSeries(ticketCounts, cumulative);
  const previous = revenueSeries(priorCounts, cumulative);
  const ceiling = cumulative ? Math.max(300, Math.ceil(Math.max(...values, ...previous) / 150) * 150) : 240;
  const activePath = curve(values, ceiling);
  const readout = hoverDay ?? selectedDay;
  const crosshair = panel.querySelector(".crosshair");
  crosshair.style.left = `${readout / 6 * 100}%`;
  crosshair.style.setProperty("--dot-top", `${100 * (1 - values[readout] / ceiling)}%`);
  crosshair.classList.toggle("show-tip", hoverDay !== null);
  crosshair.classList.toggle("edge-left", readout === 0);
  crosshair.classList.toggle("edge-right", readout === 6);
  crosshair.classList.toggle("near-top", values[readout] / ceiling > 0.83);
  panel.querySelector(".plot-tip").textContent = `${shortDays[readout]} · $${values[readout]}`;
  panel.querySelector(".current-line").setAttribute("d", activePath);
  panel.querySelector(".comparison-line").setAttribute("d", curve(previous, ceiling));
  panel.querySelector(".plot-area").setAttribute("d", `${activePath}V100H0Z`);
  panel.querySelector(".y-axis").innerHTML = [3, 2, 1, 0].map(i => `<span>$${Math.round(ceiling * i / 3)}</span>`).join("");
  panel.querySelector("#plot").setAttribute("aria-label", `${cumulative ? "Cumulative" : "Daily"} ticket revenue, this week and last week. ${fullDays.map((d, i) => `${d}, $${values[i]} versus $${previous[i]}`).join(". ")}.`);
  panel.querySelector("#total").textContent = `$${values[selectedDay]}`;
  panel.querySelector("#amount-caption").textContent = cumulative ? `revenue through ${fullDays[selectedDay]}` : `${fullDays[selectedDay]} revenue`;
  panel.querySelector("#tickets-label").textContent = `${fullDays[selectedDay]} tickets sold`;
  panel.querySelector("#ticket-count").textContent = `${ticketCounts[selectedDay]} × $${price}`;
  const slider = panel.querySelector("#tickets");
  slider.value = ticketCounts[selectedDay];
  slider.style.setProperty("--filled", `${ticketCounts[selectedDay] / 24 * 100}%`);
  slider.setAttribute("aria-valuetext", `${ticketCounts[selectedDay]} tickets at $${price} each`);
  panel.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  panel.querySelectorAll("[data-chart-day]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.chartDay) === selectedDay)));
}
function bindChart(panel) {
  if (!panel) return;
  hoverDay = null;
  const plot = panel.querySelector("#plot");
  const dayFromPointer = event => {
    const box = plot.getBoundingClientRect();
    return Math.max(0, Math.min(6, Math.round((event.clientX - box.left) / box.width * 6)));
  };
  function setHover(index) {
    if (hoverDay === index) return;
    hoverDay = index;
    displayChart(panel);
  }
  panel.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button?.dataset.mode) mode = button.dataset.mode;
    else if (button?.hasAttribute("data-chart-day")) selectedDay = Number(button.dataset.chartDay);
    else if (plot.contains(event.target)) selectedDay = dayFromPointer(event);
    else return;
    hoverDay = null;
    displayChart(panel);
  });
  panel.querySelector("#tickets").addEventListener("input", event => {
    ticketCounts[selectedDay] = event.target.valueAsNumber;
    displayChart(panel);
  });
  plot.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") setHover(dayFromPointer(event));
  });
  plot.addEventListener("pointerleave", () => setHover(null));
  displayChart(panel);
}

export { chartPanel, bindChart };
