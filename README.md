# Assignment 2 - Tables & Hand-Built Bar Charts
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![SVG](https://img.shields.io/badge/SVG-hand--built-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/SVG) [![Observable](https://img.shields.io/badge/Observable-Notebook-blue.svg)](https://observablehq.com/)

> Data Visualization. US newspaper circulation from 1945 to 2022, processed and drawn with plain JavaScript and no charting library. The data is cleaned with `map`, `filter` and `forEach` (no loops): two years are dropped, actual and estimated values are merged, and a weekday/Sunday average is added. The result is shown as an HTML table and as horizontal and vertical bar charts built from SVG `<rect>` elements.

<img src="images/horizontal-bar-chart.png" alt="Horizontal bar chart of average newspaper circulation, 1945-2022" height="320"> <img src="images/vertical-bar-chart.png" alt="Vertical bar chart of average newspaper circulation, 1945-2022" height="320">

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Assignment2.git`
2. `cd DataVisualization-Assignment2`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

**Usage example**
---
```js
// Merge estimated values and compute the average circulation per year
updated_NCData.forEach(row => {
  row.Weekday = +row.Weekday + +row.WeekdayEst;
  row.Sunday  = +row.Sunday  + +row.SundayEst;
  row.Average = (row.Weekday + row.Sunday) / 2;
});
```

**Data**
---
Newspaper circulation, 1945-2022, from the [Pew Research Center Newspapers Fact Sheet](https://www.pewresearch.org/journalism/fact-sheet/newspapers/).

**Lessons learned**
---
Processing data with JavaScript array methods, building HTML tables dynamically, and turning data values into SVG coordinates by hand.
