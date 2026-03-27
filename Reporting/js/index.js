import { chart_data } from "./components/chart.js";
import { completed_data } from "./components/completed-data.js";
import { docstats_data, handleClickEvent, handleNext, handlePrevious, search } from "./components/docstats-data.js";
import { zone_data } from "./components/zonestats-data.js";


docstats_data()
completed_data()
zone_data()
chart_data()



const debaunce = debauncing(search, 500)

document.getElementById("previous-doc").addEventListener("click", (e) => {
  handlePrevious()
})
document.getElementById("next-doc").addEventListener("click", (e) => {
  handleNext()
})
const input = document.getElementById("search-doc")
input.addEventListener("input", (e) => {
  debaunce(e.target.value)
})

document.addEventListener("click", (e) => {
  if (!input.contains(e.target)) {
    if(input.value){
    input.value = "";
    handleClickEvent()
  }
  }
});

function debauncing(fun, delay) {
  let time;
  return (arg) => {
    clearTimeout(time)
    time = setTimeout(()=>{
      fun(arg)
    },delay)
  }
}
