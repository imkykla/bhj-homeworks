const deadCounter = document.getElementById('dead');
const lostCounter = document.getElementById('lost');

// Функция для получения лунки по индексу от 1 до 9
function getHole(index) {
    return document.getElementById(`hole${index}`);
}

// Функция сброса статистики после победы или поражения
function resetGame(message) {
    alert(message);
    deadCounter.textContent = 0;
    lostCounter.textContent = 0;
}

for (let i = 1; i <= 9; i++) {
    const hole = getHole(i);

    hole.onclick = () => {
        if (hole.classList.contains('hole_has-mole')) {
            deadCounter.textContent = Number(deadCounter.textContent) + 1;
        } else {
            lostCounter.textContent = Number(lostCounter.textContent) + 1;
        }

        if (Number(deadCounter.textContent) === 10) {
            resetGame('Победа! Вы убили 10 кротов!');
        } else if (Number(lostCounter.textContent) === 5) {
            resetGame('Вы проиграли! 5 промахов.');
        }
    };
}
