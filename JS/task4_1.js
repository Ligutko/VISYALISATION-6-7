// 1. Дані, витягнуті з таблиці
const categories = ['Q1 2022', 'Q2 2022', 'Q3 2022', 'Q4 2022',
                    'Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023']; // Квартали
const profitData = [12.5, 15.8, 18.2, 22.1, 16.7, 19.4, 24.6, 28.3]; // Прибуток (млн грн)

const options = {
    // A. Дані
    series: [{
        name: 'Прибуток',
        data: profitData
    }],
    
    // B. Налаштування Chart
    chart: {
        height: 400,
        type: 'area', // Ключовий тип: Area Chart
        animations: { // Налаштування анімації
            enabled: true,
            easing: 'easeinout',
            speed: 800 
        }
    },
    
    // C. Осі та Стилізація
    xaxis: {
        categories: categories // Мітки осі X
    },
    yaxis: {
        title: { text: 'Мільйони гривень' } // Підпис осі Y
    },
    
    // D. Градієнтна Заливка
    fill: {
        type: 'gradient',
        gradient: {
            shade: 'dark',
            gradientToColors: ['#FDD835'], // Жовтий градієнт
            shadeIntensity: 1,
            opacityFrom: 0.8,
            opacityTo: 0.1,
            stops: [0, 100]
        }
    },
    stroke: {
        curve: 'smooth',
        width: 2 
    },
    title: {
        text: 'Прибуток компанії по кварталах',
        align: 'center' 
    }
};

// 3. Рендеринг графіка
const container = document.querySelector("#areaChart");
const chart = new ApexCharts(container, options);
chart.render();
