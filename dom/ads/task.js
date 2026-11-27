const rotators = document.querySelectorAll('.rotator');

rotators.forEach((rotator) => {
    const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
    let activeIndex = cases.findIndex((item) => item.classList.contains('rotator__case_active'));

    // Если активный элемент изначально не задан, берём первый
    if (activeIndex === -1) {
        activeIndex = 0;
        cases[0].classList.add('rotator__case_active');
    }

    function rotate() {
        const currentCase = cases[activeIndex];
        
        // Применяем цвет текста для текущего активного элемента (если указан data-color)
        if (currentCase.dataset.color) {
            currentCase.style.color = currentCase.dataset.color;
        }

        // Получаем задержку из data-speed или ставим 1000 мс по умолчанию
        const speed = Number(currentCase.dataset.speed) || 1000;

        setTimeout(() => {
            // Убираем активный класс у текущего элемента
            currentCase.classList.remove('rotator__case_active');

            // Вычисляем индекс следующего элемента по кругу
            activeIndex = (activeIndex + 1) % cases.length;

            // Делаем активным следующий элемент
            cases[activeIndex].classList.add('rotator__case_active');

            // Запускаем цикл заново с новыми параметрами
            rotate();
        }, speed);
    }

    rotate();
});
