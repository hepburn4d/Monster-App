/* Shared localStorage helpers. Existing feature-specific keys and data shapes stay unchanged. */
(function(){
  'use strict';
  const api = {
    read(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    },
    write(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
        return true;
      } catch (error) {
        return false;
      }
    }
  };
  Object.defineProperty(window, 'DMStorage', {
    value: Object.freeze(api),
    configurable: false,
    enumerable: false,
    writable: false
  });
})();
