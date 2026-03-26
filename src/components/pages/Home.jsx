import { useEffect } from 'react';

function Home() {
  useEffect(() => {
    // Initialize any JavaScript functionality from the original HTML
    initializeAOS();
    initializeSwiper();
  }, []);

  const initializeAOS = () => {
    // Initialize AOS (Animate On Scroll) if needed
    if (window.AOS) {
      window.AOS.init();
    }
  };

  const initializeSwiper = () => {
    // Initialize Swiper if needed
    if (window.Swiper) {
      new window.Swiper('.swiper-container', {
        slidesPerView: 1,
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        }
      });
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero__section">
        <div className="container">
          <div className="hero__content">
            <h1>Welcome to NewVilla</h1>
            <p>Find your perfect property</p>
            
            {/* Search Bar */}
            <div className="search__bar">
              <form className="search__form">
                <input 
                  type="text" 
                  placeholder="Search by location, property type, etc."
                  className="search__input"
                />
                <button type="submit" className="search__btn">Search</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured__section">
        <div className="container">
          <h2 className="section__title">Featured Properties</h2>
          <div className="properties__grid">
            {/* Properties will be rendered here */}
            <div className="property__card">
              <img src="/assets/img/property/property1.jpg" alt="Property" />
              <div className="property__info">
                <h3>Property Title</h3>
                <p>Location</p>
                <span className="property__price">$000,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta__section">
        <div className="container">
          <h2>Ready to find your dream home?</h2>
          <a href="/listing" className="cta__btn">Browse Listings</a>
        </div>
      </section>
    </div>
  );
}

export default Home;
