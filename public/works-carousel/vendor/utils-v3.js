/* 等价实现：仅覆盖本页用到的 10 个方法（自写，不含第三方代码） */
(function () {
  const q = (el) => (typeof el === 'string' ? document.querySelector(el) : el);

  window.utils = {
    device: {
      isTouch() {
        return (
          typeof window !== 'undefined' &&
          ('ontouchstart' in window || navigator.maxTouchPoints > 0)
        );
      },
    },
    math: {
      clamp(v, min, max) {
        if (min > max) [min, max] = [max, min];
        return Math.min(Math.max(v, min), max);
      },
      interpolateRange(value, inMin, inMax, outMin, outMax) {
        if (inMax === inMin) return outMin;
        const t = (value - inMin) / (inMax - inMin);
        return outMin + (outMax - outMin) * t;
      },
    },
    dom: {
      resolveElement: (el) => q(el),
      addClass(el, cls) {
        const node = q(el);
        if (node) node.classList.add(...String(cls).split(/\s+/).filter(Boolean));
        return node;
      },
      removeClass(el, cls) {
        const node = q(el);
        if (node) node.classList.remove(...String(cls).split(/\s+/).filter(Boolean));
        return node;
      },
    },
    css: {
      getCssVarValue(name) {
        return getComputedStyle(document.documentElement)
          .getPropertyValue(name)
          .trim();
      },
      getLVH() {
        return window.innerHeight / 100;
      },
    },
    system: {
      nextTick(fn) {
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fn);
        else setTimeout(fn, 0);
      },
    },
    url: {
      validateLinks() {
        document.querySelectorAll('a[href^="http"]').forEach((a) => {
          a.target = '_blank';
          a.rel = 'noreferrer';
        });
      },
    },
  };
})();
