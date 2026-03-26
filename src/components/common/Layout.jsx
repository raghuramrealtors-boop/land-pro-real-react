import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/style.css';

function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize plugins and setup scroll listeners
  useEffect(() => {
    // Initialize AOS plugin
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

    // Scroll-to-top button functionality
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scroll({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Preloader */}
      <div id="preloader">
        <div className="loader--border"></div>
      </div>

      {/* Header */}
      <header className="header__section">
        <div className="header__sticky">
          <a 
            className="humberger__menu" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="28" height="22" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 1.03846C0 0.46523 0.465715 0 1.03954 0H19.0583C19.6321 0 20.0978 0.46523 20.0978 1.03846C20.0978 1.61169 19.6321 2.07692 19.0583 2.07692H1.03954C0.465715 2.07692 0 1.61169 0 1.03846ZM25.9885 9.6923H1.03954C0.465715 9.6923 0 10.1575 0 10.7308C0 11.304 0.465715 11.7692 1.03954 11.7692H25.9885C26.5624 11.7692 27.0281 11.304 27.0281 10.7308C27.0281 10.1575 26.5624 9.6923 25.9885 9.6923ZM13.514 19.3846H1.03954C0.465715 19.3846 0 19.8498 0 20.4231C0 20.9963 0.465715 21.4615 1.03954 21.4615H13.514C14.0879 21.4615 14.5536 20.9963 14.5536 20.4231C14.5536 19.8498 14.0879 19.3846 13.514 19.3846Z" fill="currentColor"/>
            </svg>
          </a>
          <div className="container-fluid padding-lr-120">
            <div className="main__header d-flex justify-content-between align-items-center">
              <div className="main__logo">
                <h1 className="main__logo--title">
                  <Link className="main__logo--link" to="/">
                    <img className="main__logo--img" src="/assets/img/logo/nav-log.png" alt="logo-img" />
                  </Link>
                </h1>
              </div>
              <div className="main__menu d-none d-lg-block">
                <nav className="main__menu--navigation">
                  <ul className="main__menu--wrapper d-flex">
                    <li className="main__menu--items">
                      <Link className="main__menu--link" to="/">
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5.5 0L0 4.125V11H3.72581V8.59381C3.72581 7.64165 4.51713 6.87506 5.5 6.87506C6.48287 6.87506 7.27419 7.64165 7.27419 8.59381V11H11V4.125L5.5 0Z" fill="#FA4A4A"/>
                        </svg>
                        Home
                      </Link>
                      <ul className="sub__menu">
                        <li className="sub__menu--items"><Link to="/" className="sub__menu--link">Home - One</Link></li>
                        <li className="sub__menu--items"><Link to="/index-2" className="sub__menu--link">Home - Two</Link></li>
                        <li className="sub__menu--items"><Link to="/index-3" className="sub__menu--link">Home - Three</Link></li>
                        <li className="sub__menu--items"><Link to="/index-4" className="sub__menu--link">Home - Four</Link></li>
                        <li className="sub__menu--items"><Link to="/index-5" className="sub__menu--link">Home - Five</Link></li>
                      </ul>
                    </li>
                    <li className="main__menu--items">
                      <Link className="main__menu--link" to="/listing">Listing</Link>
                      <ul className="sub__menu">
                        <li className="sub__menu--items"><Link to="/listing" className="sub__menu--link">Listing Left Sidebar</Link></li>
                        <li className="sub__menu--items"><Link to="/listing-right-sidebar" className="sub__menu--link">Listing Right Sidebar</Link></li>
                        <li className="sub__menu--items"><Link to="/listing" className="sub__menu--link">Listing Grid</Link></li>
                        <li className="sub__menu--items"><Link to="/listing-list" className="sub__menu--link">Listing List</Link></li>
                        <li className="sub__menu--items"><Link to="/listing-details" className="sub__menu--link">Listing Details</Link></li>
                      </ul>
                    </li>
                    <li className="main__menu--items">
                      <Link className="main__menu--link" to="/admin/my-properties">Properties</Link>
                    </li>
                    <li className="main__menu--items">
                      <Link className="main__menu--link" to="/admin/dashboard">Dashboard</Link>
                      <ul className="sub__menu">
                        <li className="sub__menu--items"><Link to="/admin/dashboard" className="sub__menu--link">Dashboard</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/create-listing" className="sub__menu--link">Create Listing</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/chat" className="sub__menu--link">Chats</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/my-favorites" className="sub__menu--link">My Favorites</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/my-properties" className="sub__menu--link">My Properties</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/my-package" className="sub__menu--link">My Package</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/profile" className="sub__menu--link">My Profile</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/reviews" className="sub__menu--link">Reviews</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/saved-search" className="sub__menu--link">Saved Search</Link></li>
                        <li className="sub__menu--items"><Link to="/admin/settings" className="sub__menu--link">Settings</Link></li>
                      </ul>
                    </li>
                    <li className="main__menu--items">
                      <Link className="main__menu--link" to="/blog">News</Link>
                    </li>
                    <li className="main__menu--items">
                      <span className="main__menu--link">Pages</span>
                      <ul className="sub__menu">
                        <li className="sub__menu--items"><Link to="/about" className="sub__menu--link">About Us</Link></li>
                        <li className="sub__menu--items"><Link to="/contact" className="sub__menu--link">Contact Us</Link></li>
                        <li className="sub__menu--items"><Link to="/project" className="sub__menu--link">Project</Link></li>
                        <li className="sub__menu--items"><Link to="/project-details" className="sub__menu--link">Project Details</Link></li>
                        <li className="sub__menu--items"><Link to="/services-details" className="sub__menu--link">Services Details</Link></li>
                        <li className="sub__menu--items"><Link to="/login" className="sub__menu--link">Login</Link></li>
                        <li className="sub__menu--items"><Link to="/sign-up" className="sub__menu--link">Sign Up</Link></li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
              <div className="main__header--right d-flex align-items-center">
                <Link className="login__register--link" to="/login">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-users"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> <span>Login / Register</span>
                </Link>
                <Link className="add__listing--btn solid__btn" to="/admin/create-listing"><span>Add Listing</span></Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="footer__section">
        <div className="footer__wrapper">
          <div className="container-fluid padding-lr-120">
            <div className="footer__body">
              <div className="footer__item">
                <h3 className="footer__title">About Company</h3>
                <p className="footer__description">
                  Real estate marketplace connecting buyers, sellers, and agents
                </p>
              </div>
              <div className="footer__item">
                <h3 className="footer__title">Quick Links</h3>
                <ul className="footer__list">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About</Link></li>
                  <li><Link to="/listing">Listings</Link></li>
                </ul>
              </div>
              <div className="footer__item">
                <h3 className="footer__title">Contact</h3>
                <p>Email: info@newvilla.com</p>
                <p>Phone: +1234567890</p>
              </div>
            </div>
            <div className="footer__bottom">
              <p>&copy; 2026 NewVilla. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
