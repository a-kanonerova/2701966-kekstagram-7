import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showErrorMessage} from './messages.js';
import {initFilters} from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    //Отрисовываем изначальный список
    renderPictures(photos);

    //Инициализируем фильтры
    initFilters(photos, (filteredPhotos) => {
      //При переключении фильтра renderPictures очистит старые фото и нарисует новые
      renderPictures(filteredPhotos);
    });
  })
  .catch(() => {
    showErrorMessage();
  });
