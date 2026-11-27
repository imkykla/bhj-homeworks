const cookie = document.getElementById('cookie');
const counter = document.getElementById('clicker__counter');
const speedElement = document.getElementById('clicker__speed'); // элемент для скорости клика (если есть в разметке)

let clicks = 0;
let lastClickTime = null;
const initialWidth = cookie.width;

cookie.onclick = () => {
    // 1. Увеличиваем счётчик кликов
    clicks += 1;
    counter.textContent = clicks;

    // 2. Чередуем размер печеньки (увеличиваем при нечётных кликах, возвращаем при чётных)
    cookie.width = clicks % 2 !== 0 ? initialWidth + 20 : initialWidth;

    // 3. Повышенный уровень: расчёт скорости клика
    const now = new Date();
    if (lastClickTime !== null && speedElement) {
        const diffInSeconds = (now - lastClickTime) / 1000;
        const speed = (1 / diffInSeconds).toFixed(2);
        speedElement.textContent = speed;
    }
    lastClickTime = now;
};
