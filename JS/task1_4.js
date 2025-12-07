// 1. Дані, витягнуті з таблиці
const skills = ['HTML/CSS', 'JavaScript', 'Python', 'Бази даних', 'Дизайн', 'Комунікація'];
const developerA = [8, 7, 6, 5, 4, 9];

// 2. Отримання контексту Canvas
const ctx = document.getElementById('radarChart').getContext('2d');

// 3. Створення Радарної Діаграми
new Chart(ctx, {
    type: 'radar', // Ключовий тип
    data: {
        labels: skills, // Назви осей (навичок)
        datasets: [{
            label: 'Рівень компетенцій',
            data: developerA,
            borderColor: 'rgb(54, 162, 235)', // Колір контуру
            backgroundColor: 'rgba(54, 162, 235, 0.2)', // Заливка області (для візуалізації профілю)
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Профіль навичок розробника' }
        },
        scales: {
            r: { // КЛЮЧОВЕ: Налаштування радіальної осі
                min: 0, // Повинна починатися з 0
                max: 10, // Повинна закінчуватися на 10
                pointLabels: {
                    font: { size: 14 }
                }
            }
        }
    }
});