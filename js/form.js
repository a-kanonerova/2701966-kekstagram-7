import { isEscapeKey } from './util.js';
import { resetScale} from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const commentInput = uploadForm.querySelector('.text__description');

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

// Хэш-теги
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

// Комментарий
const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(commentInput, validateComment, 'Комментарий не длиннее 140 символов');

// Открытие / закрытие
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

uploadInput.addEventListener('change', () => {
  openUploadOverlay();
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

// Блокировка отправки при ошибках
uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

function closeUploadOverlay() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  uploadForm.reset();
  pristine.reset();

  // Сброс визуальных эффектов и масштаба
  resetScale();
  resetEffects();
}
