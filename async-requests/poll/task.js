const pollTitle = document.getElementById('poll__title');
const pollAnswers = document.getElementById('poll__answers');

function createAnswerButton(answerText) {
  const button = document.createElement('button');
  button.className = 'poll__answer';
  button.textContent = answerText;

  button.addEventListener('click', () => {
    alert('Спасибо, ваш голос засчитан!');
  });

  return button;
}

function renderPoll(pollData) {
  pollTitle.textContent = pollData.data.title;
  pollAnswers.innerHTML = '';

  pollData.data.answers.forEach((answerText) => {
    const button = createAnswerButton(answerText);
    pollAnswers.append(button);
  });
}

fetch('http://localhost:3333/poll')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    return response.json();
  })
  .then((pollData) => {
    renderPoll(pollData);
  })
  .catch((error) => {
    console.error('Ошибка при загрузке опроса:', error);
  });
