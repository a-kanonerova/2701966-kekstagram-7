const showMessage = (templateId) => {
  const template = document.querySelector(templateId).content;
  const messageElement = template.cloneNode(true);

  // Извлекаем сам блок (например, <section class="error">) из DocumentFragment
  const messageBlock = messageElement.querySelector('section') || messageElement.firstElementChild;

  document.body.append(messageElement);

  // Ищем кнопку внутри блока по конкретным классам
  const button = messageBlock.querySelector('.error__button') || messageBlock.querySelector('.success__button');

  // Функция удаления сообщения
  function removeMessage() {
    if (messageBlock.parentNode) {
      messageBlock.remove();
    }
    document.removeEventListener('keydown', onEscPress);
  }

  // Закрытие по Esc
  function onEscPress(evt) {
    if (evt.key === 'Escape' || evt.key === 'Esc') {
      removeMessage();
    }
  }

  // Закрытие по кнопке
  if (button) {
    button.addEventListener('click', removeMessage);
  }

  // Закрытие по клику на пустой фон вокруг сообщения
  messageBlock.addEventListener('click', (evt) => {
    // Если кликнули именно по фону (а не по внутреннему блоку)
    if (evt.target === messageBlock) {
      removeMessage();
    }
  });

  document.addEventListener('keydown', onEscPress);
};

export const showSuccessMessage = () => showMessage('#success');
export const showErrorMessage = () => showMessage('#error');
