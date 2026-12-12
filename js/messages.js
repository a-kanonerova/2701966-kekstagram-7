const showMessage = (templateId) => {
  const template = document.querySelector(templateId).content;
  const messageElement = template.cloneNode(true);

  document.body.append(messageElement);

  // Находим кнопку закрытия
  const button = messageElement.querySelector(`.${messageElement.classList[0]}__button`);

  // Закрытие по Esc
  function onEscPress(evt) {
    if (evt.key === 'Escape' || evt.key === 'Esc') {
      removeMessage();
    }
  }

  function removeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onEscPress);
  }

  // Закрытие по кнопке
  if (button) {
    button.addEventListener('click', removeMessage);
  }

  // Закрытие по клику на пустой фон вокруг сообщения
  messageElement.addEventListener('click', (evt) => {
    if (evt.target === messageElement) {
      removeMessage();
    }
  });

  document.addEventListener('keydown', onEscPress);
};

export const showSuccessMessage = () => showMessage('#success');
export const showErrorMessage = () => showMessage('#error');
