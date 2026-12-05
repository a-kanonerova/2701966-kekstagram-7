const scaleControlSmaller = document.querySelector('.scale__control--smaller');
const scaleControlBigger = document.querySelector('.scale__control--bigger');
const scaleControlValue = document.querySelector('.scale__control--value');
const imgUploadPreview = document.querySelector('.img-upload__preview img');

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

let currentScale = 100;

// Применение масштаба к картинке
const applyScale = (value) => {
  scaleControlValue.value = `${value}%`;
  imgUploadPreview.style.transform = `scale(${value / 100})`;
};

// Уменьшение
scaleControlSmaller.addEventListener('click', () => {
  if (currentScale > MIN_SCALE) {
    currentScale -= SCALE_STEP;
    applyScale(currentScale);
  }
});

// Увеличение
scaleControlBigger.addEventListener('click', () => {
  if (currentScale < MAX_SCALE) {
    currentScale += SCALE_STEP;
    applyScale(currentScale);
  }
});

// Сброс масштаба
const resetScale = () => {
  currentScale = 100;
  applyScale(currentScale);
};

export { resetScale };
