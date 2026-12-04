import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
  renderHeader(document.getElementById('site-header'));
  renderFooter(document.getElementById('site-footer'));
});
