import '../styles/main.scss';
import { initHeader } from './header.js';
import { initAnimations } from './animations.js';
import { initCarousels } from './carousel.js';
import { initDemoModal } from './demo-modal.js';

const start = () => {
  initHeader();
  initAnimations();
  initCarousels();
  initDemoModal();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
