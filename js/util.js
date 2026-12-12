const isEscapeKey = (evt) => evt.key === 'Escape' || evt.key === 'Esc' || evt.keyCode === 27;

const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;
  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

export { debounce };
export { isEscapeKey };

