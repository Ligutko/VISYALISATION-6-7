// 1. Дані, витягнуті з таблиці
const progressValues = [87, 73, 92, 68]; // Прогрес (%)
const departments = ['Продажі', 'Маркетинг', 'IT', 'HR']; // Відділи

const options = {
    // A. Дані
    series: progressValues, // Наші відсотки
    
    // B. Налаштування Chart
    chart: {
        height: 300,
        type: 'radialBar', // Ключовий тип
    },
    
    // C. Опції радіальної гістограми
    plotOptions: {
        radialBar: {
            dataLabels: {
                name: {
                    fontSize: '18px',
                },
                value: {
                    fontSize: '14px',
                },
                total: { // Додаємо загальний підсумок у центр
                    show: true,
                    label: 'Всього цілей',
                    formatter: function (w) {
                        // Тут можна розрахувати середній прогрес або вивести фіксоване число
                        const avg = w.globals.series.reduce((a, b) => a + b) / w.globals.series.length;
                        return avg.toFixed(1) + '%';
                    }
                }
            }
        }
    },
    
    // D. Мітки та Стилізація
    labels: departments, // Мітки для кожної дуги
    colors: ['#00E396', '#FEB019', '#008FFB', '#FF4560'] // Різні кольори для кожного відділу
};

// 3. Рендеринг графіка
const container = document.querySelector("#radialChart");
const chart = new ApexCharts(container, options);
chart.render();
