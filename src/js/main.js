import '../styles/main.scss';
import { initHeader } from './header.js';
import { initAnimations } from './animations.js';
import { initCarousels } from './carousel.js';

const start = () => {
  initHeader();
  initAnimations();
  initCarousels();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
