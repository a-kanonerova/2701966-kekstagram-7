const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

// Функция для получения данных
const getData = () =>
  fetch(`${BASE_URL}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка загрузки данных: ${response.status}`);
      }
      return response.json();
    });

// Функция для отправки данных
const sendData = (body) =>
  fetch(BASE_URL, {
    method: 'POST',
    body: body, // Здесь будет FormData из формы
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка отправки данных: ${response.status}`);
    }
    return response.json();
  });

export {getData, sendData};
