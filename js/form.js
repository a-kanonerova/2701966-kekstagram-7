// js/form.js
import { isEscapeKey } from './util.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const imgPreview = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const commentInput = uploadForm.querySelector('.text__description');

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

// --- Инициализация Pristine ---
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

// --- Валидация хэш-тегов ---
const getHashtags = (value) =>
  value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const validateHashtagCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagFormat = (value) =>
  getHashtags(value).every((tag) => /^#[a-zа-яё0-9]{1,19}$/i.test(tag));

const validateHashtagUnique = (value) => {
  const tags = getHashtags(value);
  return new Set(tags).size === tags.length;
};

pristine.addValidator(hashtagsInput, validateHashtagCount, 'Не больше 5 хэш-тегов');
pristine.addValidator(hashtagsInput, validateHashtagFormat, 'Хэш-тег: # + до 20 символов (буквы, цифры)');
pristine.addValidator(hashtagsInput, validateHashtagUnique, 'Хэш-теги не должны повторяться');

// --- Валидация комментария ---
const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(commentInput, validateComment, 'Комментарий не длиннее 140 символов');

// --- Открытие / закрытие ---
function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeUploadOverlay();
  }
}

function openUploadOverlay() {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

// --- ЗАГРУЗКА ИЗОБРАЖЕНИЯ ---
uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];

  if (file) {
    const fileUrl = URL.createObjectURL(file);

    // Подставляем в главное окно предпросмотра
    imgPreview.src = fileUrl;

    // Подставляем в миниатюры эффектов
    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${fileUrl})`;
    });

    // Сбрасываем настройки, если пользователь выбрал другое фото, не закрывая окно
    resetScale();
    resetEffects();

    openUploadOverlay();
  }
});

uploadCancel.addEventListener('click', () => {
  closeUploadOverlay();
});

// Esc в полях не закрывает форму
[hashtagsInput, commentInput].forEach((field) => {
  field.addEventListener('keydown', (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
    }
  });
});

// --- ОТПРАВКА ФОРМЫ (AJAX) ---
uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault(); // Отменяем перезагрузку страницы всегда

  // Если валидация не пройдена — прерываем отправку
  if (!pristine.validate()) {
    return;
  }

  // Блокируем кнопку на время запроса
  submitButton.disabled = true;

  // Собираем данные формы
  const formData = new FormData(uploadForm);

  sendData(formData)
    .then(() => {
      // Успешная отправка
      closeUploadOverlay(); // Закрываем и сбрасываем форму
      showSuccessMessage(); // Показываем сообщение
    })
    .catch(() => {
      // Ошибка при отправке
      showErrorMessage(); // Показываем сообщение
    })
    .finally(() => {
      // Разблокируем кнопку в любом случае (успех или ошибка)
      submitButton.disabled = false;
    });
});

// --- СБРОС ФОРМЫ ПРИ ЗАКРЫТИИ ---
function closeUploadOverlay() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  // Сброс самой формы и валидации
  uploadForm.reset();
  pristine.reset();

  // Сброс визуальных эффектов и масштаба
  resetScale();
  resetEffects();

  // Возвращаем тестовую картинку по умолчанию
  imgPreview.src = 'img/upload-default-image.jpg';

  // Очищаем фоны превью эффектов, чтобы вернулись стандартные из CSS
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
}
