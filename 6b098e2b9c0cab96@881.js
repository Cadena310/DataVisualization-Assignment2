function _1(htl){return(
htl.html`<style>
#info.box {
  display: flex;
  justify-content: space-between;
  font-family: Arial;
}
  
#left .name {
  color: green;
}
#right {
  text-align: right;
}
#right .course-title,
       .date  {
  color: Red;
  font-style: italic;
  font-weight: normal;
}

#middle .assign {
  align-content:end;
}
</style>

<div id="info"
  <div class="box">
    <div id="left"> <!-- My info -->
      <h3 class="name">Alexander Cadena</h3>
    </div>
    <div id="middle">
      <h1 class="assign">Assignment 2</h1>
    </div>
    <div id="right">  <!-- Class Info -->
      <h3 class="course-title">Data Visualization</h4>
      <h4 class="date">2026-02-09</h4>
    </div>
  </div>
</div>`
)}

function _2(htl){return(
htl.html`<h2>1. Table</h2>
<h4>a. Data Processing (Javascript)</h4>`
)}

function _newspaper_circulation_data(d3){return(
d3.csv("https://gist.githubusercontent.com/dakoop/a191fdcc9603800ded912786047fd998/raw/df97c4648967e46e268f01bdd20e661c4bf6884b/newspaper-circulation.csv")
)}

function _Copy_NCdata(newspaper_circulation_data){return(
newspaper_circulation_data.map(row => row)
)}

function _Remove_years(){return(
["1940", "2010"]
)}

function _updated_NCData(Copy_NCdata,Remove_years){return(
Copy_NCdata.filter(row => !Remove_years.includes(row.Year))
)}

function _7(updated_NCData){return(
updated_NCData.forEach(row => {
  // Converting the string numbers into int
  // Adding up the day with their Est counterpart
  // Final product will be in Weekday and Sunday
  row.Weekday = +row.Weekday + +row.WeekdayEst, row.Sunday = +row.Sunday + +row.SundayEst, 

  // Adding the new average key and calculating avergage of Weeday and Sunday values
  row.Average = ((row.Weekday + row.Sunday)/2),

  // Deleting the unused keys
  delete row.WeekdayEst, delete row.SundayEst})
)}

function _8(htl){return(
htl.html`<h2>1. Table</h2>
<h4>b. Table (JavaScript + HTML)</h4>`
)}

function _sortedYears(updated_NCData){return(
updated_NCData.toSorted((a,b) => a.Year - b.Year)
)}

function _10(sortedYears,html,htl){return(
htl.html`<table> <!-- Setting the table for the data -->
  <thead> <!-- 1 table Header -->
    <tr>
      <th>Year</th>
      <th>Weekdays</th>
      <th>Sundays</th>
      <th>Average</th>
  </tr>
</thead>
  
  <tbody> <!-- Setting up the data rows -->
    ${sortedYears.map(row => html`
    <tr>
      <td>${row.Year}</td>
      <td>${row.Weekday}</td>
      <td>${row.Sunday}</td>
      <td>${row.Average}</td>
    </tr>`)}
  </tbody>
  
</table>`
)}

function _11(htl){return(
htl.html`<h2>2. Horizontal Bar Chart</h2>`
)}

function _12(svgWidth,svgHeight,updated_NCData,svg,yearsMin,myHeight,barGraph_Height,myWidth,barGraph_Width,yearsMax,htl){return(
htl.html`<svg width="${svgWidth}" height=${svgHeight}>
  
  ${updated_NCData.map((row,i) => svg`
  <rect x=35 y="${(row.Year - yearsMin) * myHeight(barGraph_Height, row.Year)}"
    width="${myWidth(barGraph_Width, row.Average)}"
    height="${myHeight(barGraph_Height, row.Year)}" 
    stroke="black" 
    fill="red">
  </rect>`)}
  
  <!-- Labels -->
    <!-- Y-axis -->
      <!-- First Year in the data on the top left of y axis -->
      <text x="0" y="10" font-size="15">${yearsMin}</text>\`)

      <!-- Last Yaer in the data on the bottom left of the y axis -->
      <text x="0" y="585" font-size="15">${yearsMax}</text>\`
    
  <!-- X-axis -->
      <!-- "0" on the bottom left size of x axis -->
      <text text-anchor="start" x="35" y="595" font-size="15">0</text>

      <!-- Max boundry on the bottom right size of x axis -->
      <text text-anchor="end" x="400" y="595" font-size="15">63,000,000</text>
</svg>

<!-- x=35 is a good number font size 15  for left labels
      text-anchor helps it form cutting off the svg area. -->
     `
)}

function _svgWidth(){return(
400
)}

function _barGraph_Width(){return(
400 - 35
)}

function _myWidth(updated_NCData){return(
function myWidth(barGraph_Width, row) {
  const maxVal = Math.max(...updated_NCData.map(row => row.Average));
  return row / maxVal * barGraph_Width;
}
)}

function _svgHeight(){return(
600
)}

function _barGraph_Height(){return(
600 - 20
)}

function _myHeight(rangeYears){return(
function myHeight(barGraph_Height, row) {
  const barSeparation = (barGraph_Height / rangeYears);
  return barSeparation;
}
)}

function _years(updated_NCData){return(
updated_NCData.map(row => row.Year)
)}

function _yearsMin(years){return(
Math.min(...years)
)}

function _yearsMax(years){return(
Math.max(...years)
)}

function _rangeYears(yearsMax,yearsMin){return(
yearsMax - yearsMin + 1
)}

function _23(htl){return(
htl.html`<h2>3. Vertical Bar Chart</h2>
<h4>a. Chart</h4>`
)}

function _svgWidth_V(){return(
600
)}

function _svgHeight_V(){return(
400
)}

function _barGraph_Width_V(){return(
600 - 15
)}

function _barGraph_Height_V(){return(
400 - 20
)}

function _myWidth_V(rangeYears){return(
function myWidth_V(barGraph_Width_V, row) {
  const barSeparation = (barGraph_Width_V / rangeYears);
  return barSeparation;

}
)}

function _myHeight_V(updated_NCData){return(
function myHeight_V(barGraph_Height_V, row) {
  const maxVal = Math.max(...updated_NCData.map(row => row.Average));
  return row / maxVal * barGraph_Height_V;
}
)}

function _30(svgWidth_V,svgHeight_V,updated_NCData,svg,yearsMin,myWidth_V,barGraph_Width_V,barGraph_Height_V,myHeight_V,yearsMax,htl){return(
htl.html`<svg width="${svgWidth_V}" height=${svgHeight_V}>
  
  <!-- Vertical-Bar-Chart-->
  ${updated_NCData.map((row,i) => svg`
  <rect 
    x="${15 + (row.Year - yearsMin) * myWidth_V(barGraph_Width_V, row.Average)}" 
    y="${barGraph_Height_V - myHeight_V(barGraph_Height_V, row.Average)}"
    width="${myWidth_V(barGraph_Width_V, row.Average)}"
    height="${myHeight_V(barGraph_Height_V, row.Average)}"
    stroke="black" 
    fill="green">
  </rect>`)}
  
  <!-- Labels -->
    <!-- Y-axis -->
      <!-- First Year in the data on the top left of y axis -->
      <text x="0" y="10" font-size="15">63,000,000</text>\`

      <!-- Last Yaer in the data on the bottom left of the y axis -->
      <text x="0" y="380" font-size="15">0</text>\`
    
  <!-- X-axis -->
      <!-- "0" on the bottom left size of x axis -->
      <text text-anchor="start" x="15" y="395" font-size="15">${yearsMin}</text>

      <!-- Max boundry on the bottom right size of x axis -->
      <text text-anchor="end" x="600" y="395" font-size="15">${yearsMax}</text>
</svg>

<!-- x=35 is a good number font size 15  for left labels
      text-anchor helps it form cutting off the svg area. -->
     `
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  main.variable(observer()).define(["htl"], _1);
  main.variable(observer()).define(["htl"], _2);
  main.variable(observer("newspaper_circulation_data")).define("newspaper_circulation_data", ["d3"], _newspaper_circulation_data);
  main.variable(observer("Copy_NCdata")).define("Copy_NCdata", ["newspaper_circulation_data"], _Copy_NCdata);
  main.variable(observer("Remove_years")).define("Remove_years", _Remove_years);
  main.variable(observer("updated_NCData")).define("updated_NCData", ["Copy_NCdata","Remove_years"], _updated_NCData);
  main.variable(observer()).define(["updated_NCData"], _7);
  main.variable(observer()).define(["htl"], _8);
  main.variable(observer("sortedYears")).define("sortedYears", ["updated_NCData"], _sortedYears);
  main.variable(observer()).define(["sortedYears","html","htl"], _10);
  main.variable(observer()).define(["htl"], _11);
  main.variable(observer()).define(["svgWidth","svgHeight","updated_NCData","svg","yearsMin","myHeight","barGraph_Height","myWidth","barGraph_Width","yearsMax","htl"], _12);
  main.variable(observer("svgWidth")).define("svgWidth", _svgWidth);
  main.variable(observer("barGraph_Width")).define("barGraph_Width", _barGraph_Width);
  main.variable(observer("myWidth")).define("myWidth", ["updated_NCData"], _myWidth);
  main.variable(observer("svgHeight")).define("svgHeight", _svgHeight);
  main.variable(observer("barGraph_Height")).define("barGraph_Height", _barGraph_Height);
  main.variable(observer("myHeight")).define("myHeight", ["rangeYears"], _myHeight);
  main.variable(observer("years")).define("years", ["updated_NCData"], _years);
  main.variable(observer("yearsMin")).define("yearsMin", ["years"], _yearsMin);
  main.variable(observer("yearsMax")).define("yearsMax", ["years"], _yearsMax);
  main.variable(observer("rangeYears")).define("rangeYears", ["yearsMax","yearsMin"], _rangeYears);
  main.variable(observer()).define(["htl"], _23);
  main.variable(observer("svgWidth_V")).define("svgWidth_V", _svgWidth_V);
  main.variable(observer("svgHeight_V")).define("svgHeight_V", _svgHeight_V);
  main.variable(observer("barGraph_Width_V")).define("barGraph_Width_V", _barGraph_Width_V);
  main.variable(observer("barGraph_Height_V")).define("barGraph_Height_V", _barGraph_Height_V);
  main.variable(observer("myWidth_V")).define("myWidth_V", ["rangeYears"], _myWidth_V);
  main.variable(observer("myHeight_V")).define("myHeight_V", ["updated_NCData"], _myHeight_V);
  main.variable(observer()).define(["svgWidth_V","svgHeight_V","updated_NCData","svg","yearsMin","myWidth_V","barGraph_Width_V","barGraph_Height_V","myHeight_V","yearsMax","htl"], _30);
  return main;
}
