const timerElement = document.getElementById('timer');

// Парсим стартовое время (поддерживает и просто секунды "59", и формат "00:01:30")
function parseTime(text) {
    const parts = text.trim().split(':').map(Number);
    if (parts.length === 3) {
        return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return parts[0] || 0;
}

// Форматируем секунды в строку hh:mm:ss
function formatTime(totalSeconds) {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hours}:${minutes}:${secs}`;
}

let remainingSeconds = parseTime(timerElement.textContent);
timerElement.textContent = formatTime(remainingSeconds);

const intervalId = setInterval(() => {
    remainingSeconds -= 1;
    timerElement.textContent = formatTime(remainingSeconds);

    if (remainingSeconds <= 0) {
        clearInterval(intervalId);
        alert('Вы победили в конкурсе!');

        // Повышенный уровень #2: запуск скачивания произвольного файла
        const link = document.createElement('a');
        link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Поздравляем с победой!');
        link.download = 'prize.txt';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        link.remove();
    }
}, 1000);
