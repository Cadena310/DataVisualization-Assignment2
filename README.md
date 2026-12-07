# Assignment 2 - Tables & Hand-Built Bar Charts
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![SVG](https://img.shields.io/badge/SVG-hand--built-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/SVG) [![Observable](https://img.shields.io/badge/Observable-Notebook-blue.svg)](https://observablehq.com/)

> Data Visualization. US newspaper circulation from 1945 to 2022, processed and drawn with plain JavaScript and no charting library. The data is cleaned with `map`, `filter` and `forEach` (no loops): two years are dropped, actual and estimated values are merged, and a weekday/Sunday average is added. The result is shown as an HTML table and as horizontal and vertical bar charts built from SVG `<rect>` elements.

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment2.git`
2. `cd DataVisualization-Assignment2`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Walkthrough**
---
Everything is plain JavaScript, HTML and SVG. D3 is only used to fetch the CSV, not to draw. Each `name = ...` block below is one notebook cell.

### Part 1a - Data processing (JavaScript)
**Goal:** clean the data without `for` loops. That means dropping 1940 and 2010, converting text to numbers, folding the estimated columns into the actual ones, and adding an `Average` column.

**Step 1: load the CSV and make a working copy.**
```js
newspaper_circulation_data = d3.csv("https://gist.githubusercontent.com/.../newspaper-circulation.csv")

Copy_NCdata = newspaper_circulation_data.map(row => row)
```

**Step 2: drop the years that aren't needed.** I used `filter` with a small list of years to remove.
```js
Remove_years = ["1940", "2010"]

updated_NCData = Copy_NCdata.filter(row => !Remove_years.includes(row.Year))
```

**Step 3: merge the estimates and compute the average.** `forEach` handles each row. The unary `+` converts strings to numbers, each estimated value is added to its actual value, the average of weekday and Sunday is stored, and the leftover estimate columns are deleted.
```js
updated_NCData.forEach(row => {
  // Converting the string numbers into int
  // Adding up the day with their Est counterpart
  // Final product will be in Weekday and Sunday
  row.Weekday = +row.Weekday + +row.WeekdayEst, row.Sunday = +row.Sunday + +row.SundayEst,

  // Adding the new average key and calculating average of Weekday and Sunday values
  row.Average = ((row.Weekday + row.Sunday)/2),

  // Deleting the unused keys
  delete row.WeekdayEst, delete row.SundayEst})
```

### Part 1b - Table (JavaScript + HTML)
**Goal:** show the cleaned data as a table, sorted by year, without changing the original array.

**Step 1: sort a copy.** `toSorted` returns a new array, so `updated_NCData` keeps its original order for the charts.
```js
sortedYears = updated_NCData.toSorted((a,b) => a.Year - b.Year)
```

**Step 2: build the table.** One header row, then one `<tr>` per year, generated with `map` inside the template.
```js
htl.html`<table>
  <thead>
    <tr>
      <th>Year</th>
      <th>Weekdays</th>
      <th>Sundays</th>
      <th>Average</th>
    </tr>
  </thead>
  <tbody>
    ${sortedYears.map(row => html`
    <tr>
      <td>${row.Year}</td>
      <td>${row.Weekday}</td>
      <td>${row.Sunday}</td>
      <td>${row.Average}</td>
    </tr>`)}
  </tbody>
</table>`
```

### Part 2 - Horizontal bar chart (SVG)
**Goal:** one bar per year in a 400×600 SVG, with bar length showing the average circulation and labels on both axes.

**Step 1: chart dimensions.** I left 35px on the left for year labels and 20px at the bottom for value labels.
```js
svgWidth = 400
barGraph_Width = 400 - 35
svgHeight = 600
barGraph_Height = 600 - 20
```

**Step 2: find the year range.** This sets how many bar slots there are.
```js
years = updated_NCData.map(row => row.Year)
yearsMin = Math.min(...years)
yearsMax = Math.max(...years)
rangeYears = yearsMax - yearsMin + 1
```

**Step 3: write my own scale functions.** Bar width is proportional to the largest average. Bar height is the chart height divided evenly across the years.
```js
myWidth = function myWidth(barGraph_Width, row) {
  const maxVal = Math.max(...updated_NCData.map(row => row.Average));
  return row / maxVal * barGraph_Width;
}

myHeight = function myHeight(barGraph_Height, row) {
  const barSeparation = (barGraph_Height / rangeYears);
  return barSeparation;
}
```

**Step 4: draw a `<rect>` for each year, plus labels.** Each bar's y position comes from how far its year is from the first year. The two years the data skips (1940 and 2010) show up as gaps.
```js
htl.html`<svg width="${svgWidth}" height=${svgHeight}>
  ${updated_NCData.map((row,i) => svg`
  <rect x=35 y="${(row.Year - yearsMin) * myHeight(barGraph_Height, row.Year)}"
    width="${myWidth(barGraph_Width, row.Average)}"
    height="${myHeight(barGraph_Height, row.Year)}"
    stroke="black"
    fill="red">
  </rect>`)}

  <!-- Y-axis: first and last year -->
  <text x="0" y="10" font-size="15">${yearsMin}</text>
  <text x="0" y="585" font-size="15">${yearsMax}</text>

  <!-- X-axis: 0 and the max value -->
  <text text-anchor="start" x="35" y="595" font-size="15">0</text>
  <text text-anchor="end" x="400" y="595" font-size="15">63,000,000</text>
</svg>`
```

![Horizontal bar chart of average newspaper circulation, 1945-2022](images/horizontal-bar-chart.png)

*Part 2 - Horizontal bar chart of average daily circulation, 1945 (top) to 2022 (bottom)*

### Part 3 - Vertical bar chart (SVG)
**Goal:** the same data in a 600×400 SVG, with years along the bottom and bars growing upward.

**Step 1: swap the dimensions and scale functions.** Now width is split across the years, and height is proportional to the value.
```js
svgWidth_V = 600
svgHeight_V = 400
barGraph_Width_V = 600 - 15
barGraph_Height_V = 400 - 20

myWidth_V = function myWidth_V(barGraph_Width_V, row) {
  const barSeparation = (barGraph_Width_V / rangeYears);
  return barSeparation;
}

myHeight_V = function myHeight_V(barGraph_Height_V, row) {
  const maxVal = Math.max(...updated_NCData.map(row => row.Average));
  return row / maxVal * barGraph_Height_V;
}
```

**Step 2: draw the bars from the bottom up.** SVG's y-axis points down, so each bar's `y` is the chart height minus the bar's height.
```js
htl.html`<svg width="${svgWidth_V}" height=${svgHeight_V}>
  ${updated_NCData.map((row,i) => svg`
  <rect
    x="${15 + (row.Year - yearsMin) * myWidth_V(barGraph_Width_V, row.Average)}"
    y="${barGraph_Height_V - myHeight_V(barGraph_Height_V, row.Average)}"
    width="${myWidth_V(barGraph_Width_V, row.Average)}"
    height="${myHeight_V(barGraph_Height_V, row.Average)}"
    stroke="black"
    fill="green">
  </rect>`)}

  <!-- Y-axis: max value and 0 -->
  <text x="0" y="10" font-size="15">63,000,000</text>
  <text x="0" y="380" font-size="15">0</text>

  <!-- X-axis: first and last year -->
  <text text-anchor="start" x="15" y="395" font-size="15">${yearsMin}</text>
  <text text-anchor="end" x="600" y="395" font-size="15">${yearsMax}</text>
</svg>`
```

![Vertical bar chart of average newspaper circulation, 1945-2022](images/vertical-bar-chart.png)

*Part 3 - Vertical bar chart of the same data, 1945 (left) to 2022 (right)*

**Data**
---
Newspaper circulation, 1945-2022, from the [Pew Research Center Newspapers Fact Sheet](https://www.pewresearch.org/journalism/fact-sheet/newspapers/).

**Lessons learned**
---
Processing data with JavaScript array methods, building HTML tables dynamically, and turning data values into SVG coordinates by hand: in effect, writing my own scales before using D3's.
