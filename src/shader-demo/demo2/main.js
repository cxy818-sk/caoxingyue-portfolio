import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Stage from './Stage';
import { debounce, preloadImages } from '../utils';

gsap.registerPlugin(Draggable, InertiaPlugin, ScrollTrigger);

export function initDemo2(root) {
  const stage = new Stage(root);
  stage.resize();
  const onTick = () => stage.render();
  gsap.ticker.add(onTick);

  const onResize = () => stage.resize();
  const debouncedResize = debounce(onResize);
  window.addEventListener('resize', debouncedResize);

  preloadImages(root).then(() => {
    root.classList.remove('loading');
    stage.resize();
  });

  return () => {
    gsap.ticker.remove(onTick);
    window.removeEventListener('resize', debouncedResize);
    if (stage.effect?.observer) stage.effect.observer.kill();
    ScrollTrigger.getAll().forEach((t) => {
      if (t.trigger === root) t.kill();
    });
    stage.renderer?.dispose();
    stage.renderer?.domElement?.remove();
  };
}
