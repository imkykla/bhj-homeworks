const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
    const viewportHeight = window.innerHeight;

    reveals.forEach((reveal) => {
        const { top, bottom } = reveal.getBoundingClientRect();

        // Проверяем, находится ли хотя бы часть блока в видимой области экрана
        if (top < viewportHeight && bottom > 0) {
            reveal.classList.add('reveal_active');
        } else {
            // Опционально: убираем класс, если блок ушел из поля зрения, 
            // чтобы анимация срабатывала повторно при возврате
            reveal.classList.remove('reveal_active');
        }
    });
}

// Отслеживаем прокрутку страницы
window.addEventListener('scroll', checkReveal);

// Вызываем функцию сразу при загрузке, на случай если первый блок уже виден на экране
checkReveal();
