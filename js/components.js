/**
 * components.js - Reusable component render functions
 */

export function renderNavigation(navData) {
  return `
    
  `;
}

export function renderHero(heroData) {
  return `
    <div class="floating-shapes" aria-hidden="true">
      <div class="shape-teal"></div>
      <div class="shape-coral"></div>
    </div>
    <div class="container">
      <div class="hero-content fade-in">
        <h1>
          ${heroData.headlinePrefix}<br/>
          <span class="gradient-text">${heroData.headlineGradient}</span>
        </h1>
        <p class="hero-subtitle">${heroData.subheadline}</p>
        <div class="hero-actions">
          <button class="btn-gradient">${heroData.cta}</button>
        </div>
      </div>
    </div>
  `;
}

export function renderProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-card-content">
        <h3>${product.name}</h3>
      </div>
      <div class="product-card-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.style.display='none'"
        />
      </div>
    </div>
  `;
}

export function renderSkeletonNav() {
  return `
    <div class="container" style="display:flex;justify-content:space-between;align-items:center;">
      <div class="skeleton" style="width:120px;height:32px;"></div>
      <div style="display:flex;gap:32px;">
        <div class="skeleton" style="width:70px;height:16px;"></div>
        <div class="skeleton" style="width:70px;height:16px;"></div>
        <div class="skeleton" style="width:70px;height:16px;"></div>
      </div>
      <div class="skeleton" style="width:120px;height:40px;border-radius:9999px;"></div>
    </div>
  `;
}

export function renderSkeletonHero() {
  return `
    <div class="container" style="display:flex;flex-direction:column;align-items:center;gap:20px;">
      <div class="skeleton" style="width:60%;height:48px;margin-bottom:4px;"></div>
      <div class="skeleton" style="width:70%;height:48px;margin-bottom:8px;"></div>
      <div class="skeleton" style="width:50%;height:20px;margin-bottom:4px;"></div>
      <div class="skeleton" style="width:45%;height:20px;margin-bottom:20px;"></div>
      <div class="skeleton" style="width:160px;height:52px;border-radius:9999px;"></div>
    </div>
  `;
}

export function renderSkeletonFeatures() {
  return `
    <div class="container">
      <div style="text-align:center;margin-bottom:48px;">
        <div class="skeleton" style="width:50%;height:36px;margin:0 auto 12px;"></div>
        <div class="skeleton" style="width:35%;height:36px;margin:0 auto 20px;"></div>
        <div class="skeleton" style="width:60%;height:18px;margin:0 auto;"></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:28px;">
        ${[1,2,3].map(() => `
          <div class="skeleton" style="height:380px;border-radius:20px;"></div>
        `).join('')}
      </div>
    </div>
  `;
}