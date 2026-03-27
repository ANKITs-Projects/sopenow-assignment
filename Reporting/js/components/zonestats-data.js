import { fetchApi } from "../api.js";
import { zonestats } from "../state.js";

export const zone_data = async () => {
  showZoneSkeleton()
  const data = await fetchApi("zonestats");
  Object.assign(zonestats, data);
  present_data();
};

function present_data() {
  const container = document.querySelector(".zone-table");
  container.innerHTML = "";

  const { red, yellow, green } = zonestats;

  container.innerHTML += `
    <div class="zone-row zone-header">
      <div class="title">Zone Statistics</div>
      <div class="green">Green Zone</div>
      <div class="yellow">Yellow Zone</div>
      <div class="red">Red Zone</div>
    </div>
  `;

  const rows = [
    { key: "total_visits_count", label: "Total Visits" },
    { key: "active_count", label: "Active" },
    { key: "discharge_count", label: "Discharged" },
    { key: "avg_triage_tm", label: "Average Triage Time", isTime: true },
    { key: "avg_visit_tm", label: "Average Visit Time", isTime: true },
    { key: "avg_cons_count", label: "Average Hold Time" }
  ];

  rows.forEach((rowData) => {
    const row = document.createElement("div");
    row.className = "zone-row";

    row.innerHTML = `
      <div class="zone-cell title-cell">
        <i class="fa-solid fa-people-line"></i>
        <span>${rowData.label}</span>
      </div>

      <div class="zone-cell green-cell">
        ${formatValue(green[rowData.key], rowData.isTime)}
      </div>

      <div class="zone-cell yellow-cell">
        ${formatValue(yellow[rowData.key], rowData.isTime)}
      </div>

      <div class="zone-cell red-cell">
        ${formatValue(red[rowData.key], rowData.isTime)}
      </div>
    `;

    container.appendChild(row);
  });
}

function formatValue(value, isTime) {
  if (isTime) {
    const h = String(Math.floor(value / 60)).padStart(2, "0");
    const m = String(value % 60).padStart(2, "0");
    return `${h}:${m}`;
  }
  return value ?? 0;

}


function showZoneSkeleton() {
  const container = document.querySelector(".zone-table");
  container.innerHTML = "";

  container.innerHTML += `
    <div class="zone-row">
      <div class="skeleton" style="height:30px"></div>
      <div class="skeleton" style="height:30px"></div>
      <div class="skeleton" style="height:30px"></div>
      <div class="skeleton" style="height:30px"></div>
    </div>
  `;

  for (let i = 0; i < 6; i++) {
    container.innerHTML += `
      <div class="zone-row">
        <div class="skeleton" style="height:35px"></div>
        <div class="skeleton" style="height:35px"></div>
        <div class="skeleton" style="height:35px"></div>
        <div class="skeleton" style="height:35px"></div>
      </div>
    `;
  }
}



