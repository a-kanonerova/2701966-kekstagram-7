import { debounce } from './util.js';

const filtersBlock = document.querySelector('.img-filters');
const filtersForm = document.querySelector('.img-filters__form');
const filterButtons = filtersForm.querySelectorAll('.img-filters__button');

const FILTER_ACTIVE_CLASS = 'img-filters__button--active';
const FILTER_INACTIVE_CLASS = 'img-filters--inactive';

// Функция для получения 10 случайных неповторяющихся фото
const getRandomPhotos = (photos) => {
  const shuffled = [...photos].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 10);
};

// Функция для сортировки по комментариям (по убыванию)
const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

// Главная функция применения фильтра
const applyFilter = (filterId, photos, onRender) => {
  let filteredPhotos = [];

  switch (filterId) {
    case 'filter-random':
      filteredPhotos = getRandomPhotos(photos);
      break;
    case 'filter-discussed':
      filteredPhotos = getDiscussedPhotos(photos);
      break;
    case 'filter-default':
    default:
      filteredPhotos = photos;
      break;
  }

  onRender(filteredPhotos); // Передаем отфильтрованные данные в колбэк
};

// Инициализация фильтров
const initFilters = (photos, renderCallback) => {
  // Показываем блок фильтров
  filtersBlock.classList.remove(FILTER_INACTIVE_CLASS);

  // Оборачиваем функцию применения фильтра в debounce (500 мс по ТЗ)
  const debouncedApplyFilter = debounce((filterId) => {
    applyFilter(filterId, photos, renderCallback);
  }, 500);

  // Вешаем обработчик на клик по кнопкам фильтра
  filtersForm.addEventListener('click', (evt) => {
    const targetButton = evt.target.closest('.img-filters__button');

    // Если кликнули не по кнопке или по уже активной кнопке — игнорируем
    if (!targetButton || targetButton.classList.contains(FILTER_ACTIVE_CLASS)) {
      return;
    }

    // Меняем активный класс
    filterButtons.forEach((btn) => btn.classList.remove(FILTER_ACTIVE_CLASS));
    targetButton.classList.add(FILTER_ACTIVE_CLASS);

    // Вызываем debounced-функцию с id нажатой кнопки
    debouncedApplyFilter(targetButton.id);
  });
};

export { initFilters };
