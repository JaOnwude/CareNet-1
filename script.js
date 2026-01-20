class Carousel {
  constructor(container) {
    this.container = container;
    this.slides = container.querySelectorAll(".slide");
    this.prevBtn = container.querySelector(".prev");
    this.nextBtn = container.querySelector(".next");
    this.indicators = container.querySelectorAll(".indicator");
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 3000; // 3 seconds
    this.isPlaying = true;

    this.init();
  }

  init() {
    this.updateSlide();
    this.bindEvents();
    this.startAutoPlay();
  }

  bindEvents() {
    // Arrow buttons
    this.prevBtn.addEventListener("click", () => this.prev());
    this.nextBtn.addEventListener("click", () => this.next());

    // Indicators
    this.indicators.forEach((indicator) => {
      indicator.addEventListener("click", (e) => {
        const slideIndex = parseInt(e.target.dataset.slide);
        this.goToSlide(slideIndex);
      });
    });

    // Keyboard
    this.container.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") this.prev();
      if (e.key === "ArrowRight") this.next();
    });
    this.container.setAttribute("tabindex", "0"); // Makes it focusable

    // Pause on hover
    this.container.addEventListener("mouseenter", () => this.pauseAutoPlay());
    this.container.addEventListener("mouseleave", () => this.startAutoPlay());

    // Touch swipe (mobile)
    let startX = 0;
    this.container.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });
    this.container.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      if (Math.abs(diffX) > 50) {
        // Swipe threshold
        if (diffX > 0) this.next();
        else this.prev();
      }
    });
  }

  goToSlide(index) {
    this.currentSlide = (index + this.totalSlides) % this.totalSlides;
    this.updateSlide();
  }

  next() {
    this.goToSlide(this.currentSlide + 1);
  }

  prev() {
    this.goToSlide(this.currentSlide - 1);
  }

  updateSlide() {
    // Transform slides
    const translateX = -this.currentSlide * 100;
    this.container.querySelector(
      ".slides"
    ).style.transform = `translateX(${translateX}%)`;

    // Update indicators
    this.indicators.forEach((indicator, i) => {
      indicator.setAttribute(
        "aria-selected",
        i === this.currentSlide ? "true" : "false"
      );
    });

    // Update ARIA for active slide
    this.slides.forEach((slide, i) => {
      slide.setAttribute(
        "aria-hidden",
        i !== this.currentSlide ? "true" : "false"
      );
    });
  }

  startAutoPlay() {
    if (this.isPlaying) {
      this.autoPlayInterval = setInterval(
        () => this.next(),
        this.autoPlayDelay
      );
    }
  }

  pauseAutoPlay() {
    clearInterval(this.autoPlayInterval);
  }
}

// Initialize when DOM loads
document.addEventListener("DOMContentLoaded", () => {
  const carousel = new Carousel(document.querySelector(".carousel"));
});
