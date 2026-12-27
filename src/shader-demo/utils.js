import { Vector3 } from 'three';

// 原实现依赖 imagesLoaded 库；这里改为等价的原生实现（行为一致：等所有图片加载完成后 resolve）
const preloadImages = (root = document) => {
  const images = [...root.querySelectorAll('img')];

  return new Promise((resolve) => {
    if (!images.length) return resolve();

    let remaining = images.length;
    const done = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
    };

    images.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) return done();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  });
};

const getWorldPositionFromDOM = (element, camera, root) => {
  const rect = element.getBoundingClientRect();
  const base = root
    ? root.getBoundingClientRect()
    : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

  const xNDC = ((rect.left + rect.width / 2 - base.left) / base.width) * 2 - 1;
  const yNDC = -(((rect.top + rect.height / 2 - base.top) / base.height) * 2 - 1);

  const xWorld = xNDC * (camera.right - camera.left) / 2;
  const yWorld = yNDC * (camera.top - camera.bottom) / 2;

  return new Vector3(xWorld, yWorld, 0);
};


export const debounce = (callback, delay = 250) => {
  let timeoutID;

  return (...args) => {
    clearTimeout(timeoutID);

    timeoutID = setTimeout(() => {
      timeoutID = null;
      callback(...args);
    }, delay);
  };
};

export { preloadImages, getWorldPositionFromDOM };