import { fetchApi } from "../api.js";
import { docstats } from "../state.js";

export const docstats_data = async () => {
  showDocSkeleton();
  const data = await fetchApi("docstats");
  docstats.push(...data);
  docstats_pagination(1, 3);
  document.getElementById("previous-doc").disabled = true;

  if (docstats.length <= 3) document.getElementById("next-doc").disabled = true;
};

export function docstats_pagination(cPage, limit, displaydata = docstats) {
  let start = cPage * limit - limit;
  let end = start + limit;
  const data = displaydata.slice(start, end);

  document.getElementById("docstats-data").innerHTML = `${
    data.length > 0 &&
    data
      .map((e) => {
        const hours = Math.floor(e.avg_visit_tm / 60);
        const mins = e.avg_visit_tm % 60;
        const formattedHours = String(hours).padStart(2, "0");
        const formattedMins = String(mins).padStart(2, "0");
        const time = `${formattedHours}:${formattedMins}`;

        return `<li key=${Date.now()}>
                  <span>${e.doc_name}</span>
                  <span>${e.count}</span>
                  <span class="time-icon">
                    <i class="fa-regular fa-clock"></i>
                    <span>${time}</span>
                  </span>
                </li>`;
      })
      .join("")
  }`;
}


export const handlePrevious = () => {
  const cPage = document.getElementById("current-page");

  const page = Number(cPage.querySelector("li:nth-child(2)")?.innerText || 1);

  const newPage = page - 1;

  if (newPage < 1) return;

  docstats_pagination(newPage, 3);

  if (newPage == 1) {
    document.getElementById("previous-doc").disabled = true;
  }
  document.getElementById("next-doc").disabled = false;
  
  cPage.innerHTML = `
        <li 
            style="visibility:${newPage === 1 ? "hidden" : "visible"};">
            ${newPage - 1}
        </li>

        <li style="background-color: #676795;">
            ${newPage}
        </li>

        <li 
            style="visibility:${newPage * 3 >= docstats.length ? "hidden" : "visible"};">
            ${newPage + 1}
        </li>
    `;
};

export const handleNext = () => {
  const cPage = document.getElementById("current-page");

  const page = Number(cPage.querySelector("li:nth-child(2)")?.innerText || 1);

  const newPage = page + 1;

  docstats_pagination(newPage, 3);
  if (newPage > 1) {
    document.getElementById("previous-doc").disabled = false;
  }
  if(newPage * 3 >= docstats.length){
    document.getElementById("next-doc").disabled = true;
  }

  cPage.innerHTML = `
        <li 
            style="visibility:${newPage === 1 ? "hidden" : "visible"};">
            ${newPage - 1}
        </li>

        <li style="background-color: #676795;">
            ${newPage}
        </li>

        <li 
            style="visibility:${newPage * 3 >= docstats.length ? "hidden" : "visible"};">
            ${newPage + 1}
        </li>
    `;
};

export const search = (keyword) => {
  const searchdata = docstats.filter((e) =>
    e.doc_name.toLowerCase().startsWith(keyword.toLowerCase()),
  );
  if (searchdata.length > 0) {
    docstats_pagination(1, 3, searchdata);
  } else {
    document.getElementById("docstats-data").innerHTML = "<li> No Match..</li>";
  }
};

export const handleClickEvent = () => {
  const cPage = document.getElementById("current-page");
  const newPage = 1
  docstats_pagination(newPage, 3)
  cPage.innerHTML = `
        <li 
            style="visibility:${newPage === 1 ? "hidden" : "visible"};">
            ${newPage - 1}
        </li>

        <li style="background-color: #676795;">
            ${newPage}
        </li>

        <li 
            style="visibility:${newPage * 3 >= docstats.length ? "hidden" : "visible"};">
            ${newPage + 1}
        </li>
    `;
}

function showDocSkeleton() {
  const container = document.getElementById("docstats-data");

  container.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    container.innerHTML += `
      <li class="skeleton" style="height:40px; margin-bottom:6px;"></li>
    `;
  }
}
