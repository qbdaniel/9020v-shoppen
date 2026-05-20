/**
 * Settings
 */

document.addEventListener('alpine:init', () => {

  Alpine.store('settings', {
    settingsOpen: false,
    toggleSettings: function () {
      if (!this.settingsOpen) {
        this.showSettings()
      } else {
        this.hideSettings()
      }
    },
    showSettings: function () {
      this.settingsOpen = true
      document.getElementsByTagName('body')[0].classList.add('overflow-hidden')
    },
    hideSettings: function () {
      this.settingsOpen = false
      document.getElementsByTagName('body')[0].classList.remove('overflow-hidden')
    },
  })

})

/**
 * Initialize Hero Sliders
 * Returns a cleanup function to remove event listeners
 */
function initHeroSliders() {
  var sliders = document.querySelectorAll('.hero-slider');
  var cleanupFunctions = [];
  
  sliders.forEach(function(slider) {
    var autoplay = (slider.dataset.autoplay === 'true' || slider.dataset.autoplay === '1') ? true : false;
    var autoplayDelay = parseInt(slider.dataset.autoplayDelay) || 5000;
    var desktopHeight = parseInt(slider.dataset.desktopHeight) || 700;
    var mobileHeight = parseInt(slider.dataset.mobileHeight) || 500;
    
    // Count number of slides
    var slideCount = slider.querySelectorAll('.swiper-slide').length;
    var hasMultipleSlides = slideCount > 1;
    
    // Function to set correct height
    function setSliderHeight() {
      if (window.innerWidth >= 768) {
        slider.style.height = desktopHeight + 'px';
      } else {
        slider.style.height = mobileHeight + 'px';
      }
    }
    
    // Set initial height
    setSliderHeight();
    
    // Initialize Swiper
    new Swiper(slider, {
      loop: hasMultipleSlides,
      autoplay: (autoplay && hasMultipleSlides) ? {
        delay: autoplayDelay,
        disableOnInteraction: false,
      } : false,
      speed: 800,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true,
      },
      navigation: {
        nextEl: slider.querySelector('.swiper-button-next'),
        prevEl: slider.querySelector('.swiper-button-prev'),
      },
    });
    
    // Update height on window resize
    var resizeTimeout;
    function handleResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(setSliderHeight, 100);
    }
    window.addEventListener('resize', handleResize);
    
    // Store cleanup function
    cleanupFunctions.push(function() {
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    });
  });
  
  // Return a cleanup function that removes all event listeners
  return function cleanup() {
    cleanupFunctions.forEach(function(fn) {
      fn();
    });
  };
}

/**
 * Initialize Product Sliders
 */
function initProductSliders() {
  var sliders = document.querySelectorAll('.product-slider');
  
  sliders.forEach(function(slider) {
    var slidesPerView = parseInt(slider.dataset.slidesPerView) || 4;
    
    // Initialize Swiper
    new Swiper(slider, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: false,
      speed: 600,
      watchOverflow: true,
      watchSlidesProgress: true,
      slidesPerGroupAuto: false,
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 16,
          slidesPerGroup: 2,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 20,
          slidesPerGroup: 3,
        },
        1024: {
          slidesPerView: slidesPerView,
          spaceBetween: 24,
          slidesPerGroup: slidesPerView,
        },
      },
      pagination: {
        el: slider.querySelector('.swiper-pagination'),
        clickable: true,
      },
      navigation: {
        nextEl: slider.querySelector('.swiper-button-next'),
        prevEl: slider.querySelector('.swiper-button-prev'),
      },
    });
  });
}

// Store cleanup functions for potential teardown
var sliderCleanup = {
  heroSliders: null
};

// Initialize sliders when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  sliderCleanup.heroSliders = initHeroSliders();
  initProductSliders();
})
