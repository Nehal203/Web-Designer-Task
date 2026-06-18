/**
 * carousel.js - Carousel with touch swipe, wheel-scroll, responsive support, and slide indicator
 */

class Carousel {
  constructor(container, items) {
    this.container = container;
    this.items = items;
    this.currentIndex = 0;
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.itemsPerView = this._getItemsPerView();
    this._wheelLocked = false;

    this._render();
    this._attachEvents();
    this._update();
  }

  _getItemsPerView() {
    const w = window.innerWidth;
    if (w < 768) return 1;
    if (w < 1024) return 2;
    return 3;
  }

  _maxIndex() {
    return Math.max(0, this.items.length - this.itemsPerView);
  }

  _slideCount() {
    return this._maxIndex() + 1;
  }

  _render() {
    this.container.innerHTML = `
      <div class="slide-indicator">
        ${Array.from({ length: this._slideCount() }, (_, i) =>
          `<span class="dash${i === this.currentIndex ? ' active' : ''}"></span>`
        ).join('')}
      </div>
      <div class="carousel-wrapper">
        <div class="carousel-track">
          ${this.items.map(html => `<div class="carousel-item">${html}</div>`).join('')}
        </div>
      </div>
      <div class="carousel-controls">
        <button class="carousel-btn prev" aria-label="Previous">&#8592;</button>
        <button class="carousel-btn next" aria-label="Next">&#8594;</button>
      </div>
    `;

    this._track = this.container.querySelector('.carousel-track');
    this._wrapper = this.container.querySelector('.carousel-wrapper');
    this._prevBtn = this.container.querySelector('.prev');
    this._nextBtn = this.container.querySelector('.next');
    this._indicator = this.container.querySelector('.slide-indicator');
  }

  _attachEvents() {
    this._prevBtn.addEventListener('click', () => this.prev());
    this._nextBtn.addEventListener('click', () => this.next());

    // Touch swipe
    this._wrapper.addEventListener('touchstart', e => {
      this.touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    this._wrapper.addEventListener('touchend', e => {
      this.touchEndX = e.changedTouches[0].clientX;
      const diff = this.touchStartX - this.touchEndX;
      if (Math.abs(diff) > 40) {
        diff > 0 ? this.next() : this.prev();
      }
    }, { passive: true });

    // Mouse-wheel navigation: scrolling down/right while hovering the carousel
    // moves forward, scrolling up/left moves back. Once the carousel hits the
    // first/last slide, the event is left alone so the page keeps scrolling
    // normally instead of getting trapped.
    this._wrapper.addEventListener('wheel', e => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;

      const goingForward = delta > 0;
      const canMove = goingForward
        ? this.currentIndex < this._maxIndex()
        : this.currentIndex > 0;

      if (!canMove) return;

      e.preventDefault();

      if (this._wheelLocked) return;
      this._wheelLocked = true;

      goingForward ? this.next() : this.prev();

      setTimeout(() => {
        this._wheelLocked = false;
      }, 550);
    }, { passive: false });

    // Responsive resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const newIPV = this._getItemsPerView();
        if (newIPV !== this.itemsPerView) {
          this.itemsPerView = newIPV;
          this.currentIndex = Math.min(this.currentIndex, this._maxIndex());
          this._refreshIndicator();
          this._update();
        }
      }, 150);
    });
  }

  next() {
    if (this.currentIndex < this._maxIndex()) {
      this.currentIndex++;
      this._update();
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this._update();
    }
  }

  _refreshIndicator() {
    this._indicator.innerHTML = Array.from({ length: this._slideCount() }, (_, i) =>
      `<span class="dash${i === this.currentIndex ? ' active' : ''}"></span>`
    ).join('');
  }

  _update() {
    // Calculate item width including gap
    const trackWidth = this._track.parentElement.offsetWidth;
    const gap = window.innerWidth < 768 ? 0 : 28;
    const itemWidth = (trackWidth - gap * (this.itemsPerView - 1)) / this.itemsPerView;
    const offset = this.currentIndex * (itemWidth + gap);

    this._track.style.transform = `translateX(-${offset}px)`;

    this._prevBtn.disabled = this.currentIndex === 0;
    this._nextBtn.disabled = this.currentIndex >= this._maxIndex();

    // Update active dash
    const dashes = this._indicator.querySelectorAll('.dash');
    dashes.forEach((dash, i) => {
      dash.classList.toggle('active', i === this.currentIndex);
    });
  }
}

export default Carousel;