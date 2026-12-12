import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {openBigPicture} from './big-picture.js';
import {showErrorMessage} from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    // Если данные успешно пришли, отрисовываем их
    renderPictures(photos, openBigPicture);
  })
  .catch(() => {
    showErrorMessage();
  });
