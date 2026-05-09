const margin = { top: 40, right: 30, bottom: 70, left: 60 };
const width = 700 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

const svg = d3.select("#chart")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

// Load the external CSV file.
d3.csv("data.csv").then(function(data) {

  // Convert the hours column from text to numbers.
  data.forEach(function(d) {
    d.hours = +d.hours;
  });

  // Create the x scale for the activity categories.
  const x = d3.scaleBand()
    .domain(data.map(d => d.category))
    .range([0, width])
    .padding(0.2);

  // Create the y scale for the number of hours.
  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.hours)])
    .nice()
    .range([height, 0]);

  // Add the x-axis.
  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x));

  // Add the y-axis.
  svg.append("g")
    .call(d3.axisLeft(y));

  // Draw the bars.
  svg.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d.category))
    .attr("y", d => y(d.hours))
    .attr("width", x.bandwidth())
    .attr("height", d => height - y(d.hours));

  // Add chart title.
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", -15)
    .attr("text-anchor", "middle")
    .text("Estimated Weekly Hours by Activity");

  // Add y-axis label.
  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", -40)
    .attr("text-anchor", "middle")
    .text("Hours");
});