/**
 * main.js - App initialization
 * Orchestrates data fetching, skeleton loading, and rendering
 */

import API from './api.js';
import {
  renderNavigation,
  renderHero,
  renderProductCard,
  renderSkeletonNav,
  renderSkeletonHero,
  renderSkeletonFeatures
} from './components.js';
import Carousel from './carousel.js';

class App {
  constructor() {
    this._navEl = document.querySelector('#navigation');
    this._heroEl = document.querySelector('#hero');
    this._featuresEl = document.querySelector('#features');
    this._init();
  }

  async _init() {
    // Show skeletons immediately
    this._navEl.innerHTML = renderSkeletonNav();
    this._heroEl.innerHTML = renderSkeletonHero();
    this._featuresEl.innerHTML = renderSkeletonFeatures();

    try {
      const content = await API.getContent();
      this._render(content);
    } catch (err) {
      this._renderError(err.message);
    }
  }

  _render(content) {
    // Navigation
    this._navEl.innerHTML = renderNavigation(content.navigation);
    this._navEl.classList.add('navbar');

    // Hero
    this._heroEl.innerHTML = renderHero(content.hero);

    // Features
    const products = content.featuresSection.products;
    const productHTMLs = products.map(p => renderProductCard(p));

    // Wrap the brand name ("Grafterr") in a muted span wherever it appears in the title
    const titleHTML = content.featuresSection.title.replace(
      /Grafterr/g,
      '<span class="brand-muted">Grafterr</span>'
    );

    this._featuresEl.innerHTML = `
      <div class="container">
        <div class="section-header fade-in">
          <h2>
            ${titleHTML}<br/>
            ${content.featuresSection.titleAccent}
          </h2>
          <p>${content.featuresSection.subtitle}</p>
        </div>
        <div class="carousel-section fade-in" id="carousel-container"></div>
      </div>
    `;

    new Carousel(
      document.querySelector('#carousel-container'),
      productHTMLs
    );
  }

  _renderError(message) {
    const retryHTML = `
      <div class="error-state">
        <div class="error-icon">⚠️</div>
        <h2>Something went wrong</h2>
        <p>${message || 'Unable to load content. Please try again.'}</p>
        <button class="btn-gradient" id="retry-btn">Retry</button>
      </div>
    `;
    this._navEl.innerHTML = '';
    this._heroEl.innerHTML = '';
    this._featuresEl.innerHTML = retryHTML;

    document.querySelector('#retry-btn').addEventListener('click', () => {
      location.reload();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => new App());