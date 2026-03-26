import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Import CSS files
import './index.css'

// Initialize plugins when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePlugins);
} else {
  initializePlugins();
}

function initializePlugins() {
  // Initialize AOS (Animate On Scroll)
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
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
