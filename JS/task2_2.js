// Дані для вузлів та зв'язків
const nodes = [
    {id: 1, name: "Олег", group: "Розробники"},
    {id: 2, name: "Анна", group: "Дизайнери"},
    {id: 3, name: "Петро", group: "Менеджери"},
    {id: 4, name: "Марія", group: "Розробники"},
    {id: 5, name: "Іван", group: "Дизайнери"}
];

const links = [
    {source: 2, target: 1, type: "Співпраця"},
    {source: 4, target: 1, type: "Команда"},
    {source: 2, target: 3, type: "Проект"},
    {source: 2, target: 5, type: "Команда"},
    {source: 3, target: 4, type: "Проект"}
];

// Налаштування розмірів
const width = 600, height = 400;

const svg = d3.select("#d3-force").append("svg")
    .attr("width", width)
    .attr("height", height);

// 1. Створення симуляції
const simulation = d3.forceSimulation(nodes)
    // Сила, що стягує пов'язані вузли (Пружина)
    .force("link", d3.forceLink(links).id(d => d.id).distance(100))
    // Сила, що відштовхує всі вузли один від одного (Магніт)
    .force("charge", d3.forceManyBody().strength(-200))
    // Сила, що центрує граф
    .force("center", d3.forceCenter(width / 2, height / 2));

// 2. Малювання зв'язків (ліній)
const link = svg.append("g")
    .attr("stroke", "#999")
    .attr("stroke-opacity", 0.6)
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("stroke-width", 2);

// 3. Малювання вузлів (кіл)
const colorScale = d3.scaleOrdinal(d3.schemeCategory10); // Шкала кольорів для груп
const node = svg.append("g")
    .attr("stroke", "#fff")
    .attr("stroke-width", 1.5)
    .selectAll("circle")
    .data(nodes)
    .join("circle")
    .attr("r", 10)
    .attr("fill", d => colorScale(d.group)) // Колір за групою
    .call(d3.drag() // 4. Додавання можливості перетягування
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

// 5. Додавання міток (тексту)
const label = svg.append("g")
    .attr("class", "labels")
    .selectAll("text")
    .data(nodes)
    .join("text")
    .attr("dy", "0.35em")
    .attr("text-anchor", "middle")
    .style("font-size", "10px")
    .text(d => d.name);

// 6. Функція "Tick" (оновлення позиції)
simulation.on("tick", () => {
    // Оновлення позицій ліній
    link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

    // Оновлення позицій вузлів
    node
        .attr("cx", d => d.x)
        .attr("cy", d => d.y);
        
    // Оновлення позицій міток
    label
        .attr("x", d => d.x)
        .attr("y", d => d.y);
});

// Функції для Drag-and-Drop (потрібні для симуляції)
function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x; // Фіксуємо позицію x
    d.fy = d.y; // Фіксуємо позицію y
}

function dragged(event, d) {
    d.fx = event.x; // Оновлюємо фіксовану позицію під час перетягування
    d.fy = event.y;
}

function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null; // Знімаємо фіксацію після відпускання
    d.fy = null;
}
