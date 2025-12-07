// Дані для візуалізації (Зріст/Вага)
const data = [
    {name: "Олександр", height: 175, weight: 70, gender: "Чоловік"},
    {name: "Марія", height: 165, weight: 55, gender: "Жінка"},
    {name: "Петро", height: 180, weight: 85, gender: "Чоловік"},
    {name: "Анна", height: 160, weight: 50, gender: "Жінка"},
    {name: "Сергій", height: 185, weight: 90, gender: "Чоловік"},
    {name: "Катерина", height: 170, weight: 60, gender: "Жінка"},
    {name: "Дмитро", height: 178, weight: 75, gender: "Чоловік"},
    {name: "Олена", height: 168, weight: 58, gender: "Жінка"}
];

// 1. Налаштування розмірів та полів
const margin = {top: 20, right: 30, bottom: 40, left: 40};
const width = 800 - margin.left - margin.right;
const height = 600 - margin.top - margin.bottom;

// 2. Створення SVG-полотна
const svg = d3.select("#scatterplot")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

// 3. Створення Шкал (Scales)
const xScale = d3.scaleLinear()
    .domain(d3.extent(data, d => d.height)) // Діапазон вхідних даних (Зріст)
    .range([0, width]); // Діапазон пікселів
const yScale = d3.scaleLinear()
    .domain(d3.extent(data, d => d.weight)) // Діапазон вхідних даних (Вага)
    .range([height, 0]);
const colorScale = d3.scaleOrdinal()
    .domain(["Чоловік", "Жінка"]) // Категорії
    .range(["#1f77b4", "#ff7f0e"]); // Кольори (Синій/Помаранчевий)

// 4. Малювання осей та підписів
svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale)); // Вісь X

svg.append("g")
    .call(d3.axisLeft(yScale)); // Вісь Y
    
// (Код для підписів осей пропущено для стислості, але він є у файлі)

// 5. Зв'язування даних та малювання точок
const tooltip = d3.select(".tooltip");
svg.selectAll(".dot")
    .data(data)
    .enter().append("circle")
    .attr("class", "dot")
    .attr("r", 6) // Радіус точки
    .attr("cx", d => xScale(d.height)) // Координата X (зріст)
    .attr("cy", d => yScale(d.weight)) // Координата Y (вага)
    .style("fill", d => colorScale(d.gender)) // Колір за статтю
    // 6. Інтерактивність (on "mouseover")
    .on("mouseover", function (event, d) {
        tooltip.transition()
            .duration(200)
            .style("opacity", .9); // Показати підказку
        tooltip.html(`Ім'я: ${d.name}<br/>Зріст: ${d.height} см<br/>Вага: ${d.weight} кг`) // Вміст
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 28) + "px");
    })
    // 7. Інтерактивність (on "mouseout")
    .on("mouseout", function() {
        tooltip.transition()
            .duration(500)
            .style("opacity", 0); // Приховати підказку
    });