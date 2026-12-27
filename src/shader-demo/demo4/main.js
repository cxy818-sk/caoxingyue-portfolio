import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { debounce, preloadImages } from '../utils';
import Stage from './Stage';

gsap.registerPlugin(Draggable, InertiaPlugin, ScrollTrigger);

export function initDemo4(root) {
  const carouselWrapper = root;
  const carouselInnerRef = root.querySelector('.content__carousel-inner');

  const stage = new Stage(carouselWrapper);
  let scrollPos = 0;

  const draggable = new Draggable(carouselInnerRef, {
    type: 'x',
    inertia: true,
    dragResistance: 0.5,
    edgeResistance: 0.5,
    throwResistance: 0.5,
    throwProps: true,
    onDrag() {
      const progress = gsap.utils.normalize(draggable.maxX, draggable.minX, draggable.x);
      scrollPos = scrollTriggerInstance.start + (scrollTriggerInstance.end - scrollTriggerInstance.start) * progress;
      scrollTriggerInstance.scroll(scrollPos);
      if (stage.effect.callback) stage.effect.callback();
    },
    onThrowUpdate() {
      const progress = gsap.utils.normalize(draggable.maxX, draggable.minX, draggable.x);
      scrollPos = scrollTriggerInstance.start + (scrollTriggerInstance.end - scrollTriggerInstance.start) * progress;
      scrollTriggerInstance.scroll(scrollPos);
      if (stage.effect.callback) stage.effect.callback();
    },
  });

  let maxScroll = Math.abs(Math.min(0, window.innerWidth - carouselInnerRef.scrollWidth));

  const scrollTriggerInstance = ScrollTrigger.create({
    trigger: carouselWrapper,
    start: 'top top',
    end: `+=${2.5 * maxScroll}`,
    pin: true,
    pinType: 'transform',
    scrub: 0.05,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate(e) {
      const x = -maxScroll * e.progress;
      gsap.set(carouselInnerRef, { x });
      draggable.x = x;
      draggable.update();
      if (stage.effect.callback) stage.effect.callback();
    },
  });

  const onTick = () => stage.render();
  gsap.ticker.add(onTick);

  function resize() {
    const innerWidth = carouselInnerRef.scrollWidth;
    const viewportWidth = window.innerWidth;
    maxScroll = Math.abs(Math.min(0, viewportWidth - innerWidth));
    draggable.applyBounds({ minX: -maxScroll, maxX: 0 });
    scrollTriggerInstance.refresh();
    stage.resize();
  }

  const debouncedResize = debounce(resize);
  window.addEventListener('resize', debouncedResize);

  preloadImages(root).then(() => {
    root.classList.remove('loading');
    resize();
  });

  return () => {
    gsap.ticker.remove(onTick);
    window.removeEventListener('resize', debouncedResize);
    draggable.kill();
    scrollTriggerInstance.kill();
    if (stage.effect?.observer) stage.effect.observer.kill();
    stage.renderer?.dispose();
    stage.renderer?.domElement?.remove();
    gsap.set(carouselInnerRef, { x: 0 });
  };
}
