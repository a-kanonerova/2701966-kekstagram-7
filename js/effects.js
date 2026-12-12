import noUiSlider from '../vendor/nouislider/nouislider.min.mjs';

const imgUploadPreview = document.querySelector('.img-upload__preview img');
const effectLevel = document.querySelector('.effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectsList = document.querySelector('.effects__list');

// Настройки для каждого эффекта
const effectsSettings = {
  chrome: {
    filter: 'grayscale',
    unit: '',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
  },
  sepia: {
    filter: 'sepia',
    unit: '',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
  },
  marvin: {
    filter: 'invert',
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
  },
  phobos: {
    filter: 'blur',
    unit: 'px',
    min: 0,
    max: 3,
    step: 0.1,
    start: 3,
  },
  heat: {
    filter: 'brightness',
    unit: '',
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
  },
  none: {
    filter: 'none',
    unit: '',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
  },
};

let currentEffect = 'none';

// Инициализация noUiSlider
noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100,
  },
  start: 100,
  step: 1,
  connect: 'lower',
});

// Обновление стиля картинки и скрытого поля
const updateEffect = (value) => {
  const settings = effectsSettings[currentEffect];

  // Записываем значение в скрытое поле
  effectLevelValue.value = value;

  if (currentEffect === 'none') {
    imgUploadPreview.style.filter = 'none';
    return;
  }

  // Применяем фильтр
  imgUploadPreview.style.filter = `${settings.filter}(${value}${settings.unit})`;
};

// Событие слайдера
effectLevelSlider.noUiSlider.on('update', (values, handle) => {
  updateEffect(values[handle]);
});

// Переключение эффектов
effectsList.addEventListener('change', (evt) => {
  if (!evt.target.matches('.effects__radio')) {
    return;
  }

  currentEffect = evt.target.value;
  const settings = effectsSettings[currentEffect];

  // Оригинал (none) - скрываем слайдер
  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    imgUploadPreview.style.filter = 'none';
    effectLevelValue.value = '';
    return;
  }

  // Другие эффекты - показываем слайдер
  effectLevel.classList.remove('hidden');

  // Обновляем настройки слайдера
  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: settings.min,
      max: settings.max,
    },
    step: settings.step,
    start: settings.start,
  });
});

// Сброс эффектов
const resetEffects = () => {
  currentEffect = 'none';
  const noneRadio = effectsList.querySelector('input[value="none"]');
  if (noneRadio) {
    noneRadio.checked = true;
  }

  effectLevel.classList.add('hidden');
  imgUploadPreview.style.filter = 'none';
  effectLevelValue.value = '';
};

export { resetEffects };
