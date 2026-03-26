import { useEffect } from 'react';

/**
 * Hook to initialize and refresh AOS (Animate On Scroll) plugin
 * Call this hook in components that need scroll animations
 */
export const useAOS = () => {
  useEffect(() => {
    if (window.AOS) {
      // Initialize AOS on component mount
      window.AOS.init({
        once: true,
        disable: function () {
          var maxWidth = 767;
          return window.innerWidth < maxWidth;
        },
      });
    }
  }, []);
};

/**
 * Hook to reinitialize AOS when needed (e.g., after DOM updates)
 */
export const useRefreshAOS = (dependency = []) => {
  useEffect(() => {
    if (window.AOS) {
      window.AOS.refresh();
    }
  }, dependency);
};

/**
 * Hook to initialize GLightbox plugin
 */
export const useGLightbox = () => {
  useEffect(() => {
    if (window.GLightbox) {
      const customLightboxHTML = `<div id="glightbox-body" class="glightbox-container">
        <div class="gloader visible"></div>
        <div class="goverlay"></div>
        <div class="gcontainer">
        <div id="glightbox-slider" class="gslider"></div>
        <button class="gnext gbtn" tabindex="0" aria-label="Next" data-customattribute="example">{nextSVG}</button>
        <button class="gprev gbtn" tabindex="1" aria-label="Previous">{prevSVG}</button>
        <button class="gclose gbtn" tabindex="2" aria-label="Close">{closeSVG}</button>
        </div>
        </div>`;
      
      return window.GLightbox({
        touchNavigation: true,
        lightboxHTML: customLightboxHTML,
        loop: true,
      });
    }
  }, []);
};

/**
 * Hook to initialize Swiper carousel
 */
export const useSwiper = (selector, options = {}) => {
  useEffect(() => {
    if (window.Swiper) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (!el.swiper) {
          new window.Swiper(el, options);
        }
      });
    }
  }, [selector, options]);
};

/**
 * Main initialization hook - initializes all plugins
 */
export const usePluginsInit = () => {
  useEffect(() => {
    // Initialize AOS
    if (window.AOS) {
      window.AOS.init({
        once: true,
        disable: function () {
          return window.innerWidth < 767;
        },
      });
    }

    // Initialize GLightbox
    if (window.GLightbox) {
      const customLightboxHTML = `<div id="glightbox-body" class="glightbox-container">
        <div class="gloader visible"></div>
        <div class="goverlay"></div>
        <div class="gcontainer">
        <div id="glightbox-slider" class="gslider"></div>
        <button class="gnext gbtn" tabindex="0" aria-label="Next">{nextSVG}</button>
        <button class="gprev gbtn" tabindex="1" aria-label="Previous">{prevSVG}</button>
        <button class="gclose gbtn" tabindex="2" aria-label="Close">{closeSVG}</button>
        </div>
        </div>`;
      
      window.GLightbox({
        touchNavigation: true,
        lightboxHTML: customLightboxHTML,
        loop: true,
      });
    }
  }, []);
};

export default usePluginsInit;
