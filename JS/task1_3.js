// Дані, витягнуті з таблиці
const specialties = ['Інформатика', 'Економіка', 'Маркетинг', 'Дизайн', 'Психологія'];
const data2021 = [45, 38, 25, 20, 30];
const data2022 = [52, 35, 30, 25, 33];
const data2023 = [58, 40, 35, 28, 37];

const ctx = document.getElementById('barChart').getContext('2d');

new Chart(ctx, {
    type: 'bar', 
    data: {
        labels: specialties, 
        datasets: [ // Три об'єкти = три групи стовпців
            {
                label: '2021 Рік',
                data: data2021,
                backgroundColor: 'rgba(255, 99, 132, 0.8)' // Червоний
            },
            {
                label: '2022 Рік',
                data: data2022,
                backgroundColor: 'rgba(54, 162, 235, 0.8)' // Синій
            },
            {
                label: '2023 Рік',
                data: data2023,
                backgroundColor: 'rgba(75, 192, 192, 0.8)' // Бірюзовий
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Порівняння кількості студентів за спеціальностями (2021-2023)'
            },
            legend: { position: 'top' }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Кількість студентів'
                }
            }
        }
    }
});