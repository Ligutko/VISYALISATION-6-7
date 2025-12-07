// Імпортуємо дані з нашого локального модуля
import { months, sales, trend } from './data.js';

// 1. Знаходимо контекст Canvas
const ctx = document.getElementById('lineChartContainer').getContext('2d');

// 2. Створюємо новий графік
new Chart(ctx, {
    type: 'line',
    data: {
        labels: months,
        datasets: [
            {
                label: 'Фактичні продажі',
                data: sales,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.4 
            },
            {
                label: 'Тренд',
                data: trend,
                borderColor: 'rgb(255, 99, 132)',
                borderDash: [8, 4], // Пунктирна лінія
                tension: 0.4
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Продажі компанії за рік vs. Тренд' },
            legend: { position: 'top' }
        },
        scales: {
            y: { title: { display: true, text: 'Тисячі гривень' } }
        }
    }
});