import { fetchApi } from "../api.js";
import { completed } from "../state.js";

export const completed_data = async () => {
  showCompletedSkeleton()
  const data = await fetchApi("completed");
  Object.assign(completed, data);
  present_data();
};

function present_data() {
  const completedDiv = document.getElementById("completed-payrole-residency");
completedDiv.innerHTML = ""
  if (completed && Object.keys(completed).length > 0) {
    const { Payor, Residency } = completed;
    const payorkeys = Object.keys(Payor)
    const residencykeys = Object.keys(Residency)

    for (let val of payorkeys) {
      let count = Payor[val].count;
      let time = Payor[val].time;
      let keystr = val.split("_").join(" ");

        const hours = Math.floor(time / 60);
        const mins = time % 60;
        const formattedHours = String(hours).padStart(2, "0");
        const formattedMins = String(mins).padStart(2, "0");
        time = `${formattedHours}:${formattedMins}`;
      

      const div = document.createElement("div");
      div.classList.add("item-lmc");
      div.innerHTML = `
        <p><i class="fa-solid fa-umbrella"></i><span>${keystr}</span></p>
            <div>
              <h3>${count}</h3>
              <div class="left-item">
                <i class="fa-regular fa-clock"></i>
                <span>${time}</span>
              </div>
            </div>
      `;
      completedDiv.appendChild(div);
    }

    for (let val of residencykeys) {
      let count = Residency[val].count;
      let time = Residency[val].time;
      let keystr = val.split("_").join(" ");

        const hours = Math.floor(time / 60);
        const mins = time % 60;
        const formattedHours = String(hours).padStart(2, "0");
        const formattedMins = String(mins).padStart(2, "0");
        time = `${formattedHours}:${formattedMins}`;
      

      const div = document.createElement("div");
      div.classList.add("item-lmc");
      div.innerHTML = `
        <p><i class="fa-solid fa-umbrella"></i><span>${keystr}</span></p>
            <div>
              <h3>${count}</h3>
              <div class="left-item">
                <i class="fa-regular fa-clock"></i>
                <span>${time}</span>
              </div>
            </div>
      `;
      completedDiv.appendChild(div);
    }
  }
}

// function showCompletedSkeleton() {
//   const container = document.getElementById("completed-payrole-residency");

//   container.innerHTML = "";

//   for (let i = 0; i < 4; i++) {
//     container.innerHTML += `
//       <div class="item-lmc">
//         <div class="skeleton" style="height:20px; width:60%; margin-bottom:6px;"></div>
//         <div class="skeleton" style="height:30px;"></div>
//       </div>
//     `;
//   }
// }

function showCompletedSkeleton() {
  const container = document.getElementById("completed-payrole-residency");

  container.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    container.innerHTML += `
      <div class="item-lmc">
        <p>
          <div class="skeleton" style="height:16px; width:120px;"></div>
        </p>
        <div>
          <div class="skeleton" style="height:28px; width:40px; margin-bottom:6px;"></div>
          <div class="left-item">
            <div class="skeleton" style="height:14px; width:60px;"></div>
          </div>
        </div>
      </div>
    `;
  }
}