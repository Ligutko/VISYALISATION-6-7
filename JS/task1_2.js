// 1. Дані, витягнуті з таблиці (Суми та Категорії)
const categories = ['Продукти', 'Житло', 'Транспорт', 'Розваги', 'Одяг', 'Інше'];
const amounts = [8000, 12000, 3000, 2000, 1500, 3500]; // [cite: 94, 95, 103]

// Кольори для кожного сектору (використовуються HEX-коди з прикладу) [cite: 111-116]
const segmentColors = [
    '#FF6384', // Продукти (Рожевий)
    '#36A2EB', // Житло (Синій)
    '#FFCE56', // Транспорт (Жовтий)
    '#4BCOCO', // Розваги (Ціан)
    '#9966FF', // Одяг (Фіолетовий)
    '#FF9F40'  // Інше (Помаранчевий)
];

// 2. Отримання контексту Canvas
const ctx = document.getElementById('pieChart').getContext('2d');

// 3. Створення Кругової Діаграми
new Chart(ctx, {
    type: 'pie', // Ключовий тип
    data: {
        labels: categories, // Мітки для легенди
        datasets: [{
            data: amounts, // Значення секторів
            backgroundColor: segmentColors // Колірний масив
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Розподіл сімейного бюджету' // [cite: 125]
            },
            legend: { 
                position: 'right' // Легенда праворуч [cite: 132]
            }
        }
    }
});