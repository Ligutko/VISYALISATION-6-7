// 1. Дані (Дата та OHLC: [Відкриття, Максимум, Мінімум, Закриття])
const data = [
    // [Дата, [O, H, L, C]]
    {x: new Date('2023-01-01'), y: [100, 105, 98, 103]},
    {x: new Date('2023-01-02'), y: [103, 108, 101, 106]},
    {x: new Date('2023-01-03'), y: [106, 109, 104, 105]}, // Падіння (106 -> 105)
    {x: new Date('2023-01-04'), y: [105, 107, 102, 104]}, // Падіння (105 -> 104)
    {x: new Date('2023-01-05'), y: [104, 110, 103, 108]},
    {x: new Date('2023-01-06'), y: [108, 112, 106, 111]},
    {x: new Date('2023-01-07'), y: [111, 114, 109, 110]} // Падіння (111 -> 110)
];

const options = {
    series: [{
        data: data
    }],
    chart: {
        type: 'candlestick', // Ключовий тип
        height: 400,
    },
    title: {
        text: 'Динаміка ціни акцій (Candlestick Chart)',
        align: 'left'
    },
    xaxis: {
        type: 'datetime', // Вісь X має бути оброблена як дати
    },
    plotOptions: {
        candlestick: {
            colors: {
                upward: '#00B746', // Зростання: Зелений
                downward: '#FF4560' // Падіння: Червоний
            }
        }
    },
    tooltip: {
        enabled: true, // Вмикаємо інтерактивні підказки
        x: { format: 'dd MMM' }
    }
};

// 3. Рендеринг графіка
const container = document.querySelector("#candlestickChart");
const chart = new ApexCharts(container, options);
chart.render();
