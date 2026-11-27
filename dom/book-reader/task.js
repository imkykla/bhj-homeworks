const book = document.getElementById('book');

// 1. Управление размером шрифта
const fontSizeControls = document.querySelectorAll('.book__control_font-size .font-size');

fontSizeControls.forEach((control) => {
    control.addEventListener('click', (event) => {
        event.preventDefault();

        // Убираем активный класс у всех кнопок шрифта и добавляем текущей
        fontSizeControls.forEach((btn) => btn.classList.remove('font-size_active'));
        control.classList.add('font-size_active');

        // Сбрасываем старые классы размера у книги
        book.classList.remove('book_fs-small', 'book_fs-big');

        // Добавляем новый класс в зависимости от data-size
        const size = control.dataset.size;
        if (size === 'small') {
            book.classList.add('book_fs-small');
        } else if (size === 'big') {
            book.classList.add('book_fs-big');
        }
    });
});

// 2. Управление цветом текста (повышенный уровень)
const textColorControls = document.querySelectorAll('.book__control_color .color');

textColorControls.forEach((control) => {
    control.addEventListener('click', (event) => {
        event.preventDefault();

        textColorControls.forEach((btn) => btn.classList.remove('color_active'));
        control.classList.add('color_active');

        book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');

        const textColor = control.dataset.textColor;
        if (textColor) {
            book.classList.add(`book_color-${textColor}`);
        }
    });
});

// 3. Управление цветом фона (повышенный уровень)
const bgColorControls = document.querySelectorAll('.book__control_background .color');

bgColorControls.forEach((control) => {
    control.addEventListener('click', (event) => {
        event.preventDefault();

        bgColorControls.forEach((btn) => btn.classList.remove('color_active'));
        control.classList.add('color_active');

        book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');

        const bgColor = control.dataset.bgColor;
        if (bgColor) {
            book.classList.add(`book_bg-${bgColor}`);
        }
    });
});
