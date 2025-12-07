// Дані для фільмів (Початковий рейтинг)
let barData = [6.5, 7.1, 5.9, 8.3, 4.2]; 
const filmLabels = ['Фільм А', 'Фільм Б', 'Фільм В', 'Фільм Г', 'Фільм Д'];

// 1. Отримання кінцевого рейтингу для анімації (приклад)
const finalRatings = [8.2, 7.8, 6.7, 9.1, 5.5];
const initialRatings = [6.5, 7.1, 5.9, 8.3, 4.2];

// Налаштування розмірів
const margin = {top: 20, right: 30, bottom: 60, left: 50};
const width = 600 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

// Створення SVG-полотна
const svg = d3.select("#d3-animated-bar")
    .append("svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height + margin.top + margin.bottom)
    .append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

// Шкали
const xScale = d3.scaleBand()
    .domain(filmLabels)
    .range([0, width])
    .padding(0.3);

const yScale = d3.scaleLinear()
    .domain([0, 10]) // Рейтинг від 0 до 10
    .range([height, 0]);

// Осі
svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale))
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");

svg.append("g")
    .call(d3.axisLeft(yScale));

// Підписи осей
svg.append("text")
    .attr("transform", `translate(${width/2}, ${height + 50})`)
    .style("text-anchor", "middle")
    .style("font-size", "14px")
    .style("font-weight", "bold")
    .text("Фільми");

svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", 0 - margin.left + 10)
    .attr("x", 0 - (height / 2))
    .attr("dy", "1em")
    .style("text-anchor", "middle")
    .style("font-size", "14px")
    .style("font-weight", "bold")
    .text("Рейтинг");

// Малювання стовпців
svg.selectAll(".bar")
    .data(barData)
    .enter()
    .append("rect")
    .attr("class", "bar")
    .attr("x", (d, i) => xScale(filmLabels[i]))
    .attr("y", d => yScale(d))
    .attr("width", xScale.bandwidth())
    .attr("height", d => height - yScale(d))
    .attr("fill", "#4CAF50");

// Додавання значень на стовпцях
const labels = svg.selectAll(".label")
    .data(barData)
    .enter()
    .append("text")
    .attr("class", "label")
    .attr("x", (d, i) => xScale(filmLabels[i]) + xScale.bandwidth() / 2)
    .attr("y", d => yScale(d) - 5)
    .attr("text-anchor", "middle")
    .style("font-size", "12px")
    .style("font-weight", "bold")
    .text(d => d.toFixed(1));

// Флаг для перемикання між початковими та кінцевими даними
let isInitial = true;

// Функція оновлення даних та запуску анімації
window.updateD3Data = function() {
    // 2. Оновлюємо дані (перемикаємо між початковими та кінцевими рейтингами)
    barData = isInitial ? finalRatings : initialRatings;
    isInitial = !isInitial;

    // Анімація стовпців
    svg.selectAll(".bar")
        .data(barData) // Зв'язуємо нові дані
        .transition() // <-- ПОЧАТОК АНІМАЦІЇ
        .duration(1000) // Тривалість 1 секунда
        .attr("y", d => yScale(d)) // Переміщуємо верхню частину стовпця на нове значення
        .attr("height", d => height - yScale(d)); // Змінюємо висоту стовпця

    // Анімація міток
    svg.selectAll(".label")
        .data(barData)
        .transition()
        .duration(1000)
        .attr("y", d => yScale(d) - 5)
        .tween("text", function(d) {
            const i = d3.interpolate(parseFloat(this.textContent), d);
            return function(t) {
                this.textContent = i(t).toFixed(1);
            };
        });
};
