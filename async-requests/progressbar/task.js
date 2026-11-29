const form = document.getElementById('form');
const progress = document.getElementById('progress');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const xhr = new XMLHttpRequest();

  xhr.upload.addEventListener('progress', (uploadEvent) => {
    if (uploadEvent.lengthComputable) {
      progress.value = uploadEvent.loaded / uploadEvent.total;
    }
  });

  xhr.addEventListener('error', () => {
    console.error('Ошибка при отправке файла на сервер.');
  });

  xhr.open('POST', 'http://localhost:3333/upload');
  xhr.send(formData);
});
