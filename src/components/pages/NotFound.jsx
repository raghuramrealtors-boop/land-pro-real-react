import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="notfound-page">
      <section className="notfound__section section--padding" style={{ minHeight: '70vh' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 text-center">
              <div className="notfound__content">
                <h1 className="notfound__code display-1 fw-bold text-primary">404</h1>
                <h2 className="notfound__title mb-3">Page Not Found</h2>
                <p className="notfound__description mb-4 text-muted">
                  Sorry, the page you are looking for does not exist. It might have been moved or deleted.
                </p>
                <div className="d-flex gap-3 justify-content-center">
                  <Link to="/" className="btn btn-primary">
                    Go to Home
                  </Link>
                  <Link to="/listing" className="btn btn-outline-primary">
                    Browse Listings
                  </Link>
                </div>
              </div>

              {/* Illustration */}
              <div className="notfound__illustration mt-5">
                <svg
                  width="300"
                  height="300"
                  viewBox="0 0 300 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="150" cy="150" r="140" fill="#f0f0f0" />
                  <text
                    x="150"
                    y="180"
                    fontSize="80"
                    fontWeight="bold"
                    textAnchor="middle"
                    fill="#fa4a4a"
                    opacity="0.5"
                  >
                    404
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Suggestions */}
      <section className="suggestions__section section--padding bg-light">
        <div className="container">
          <h3 className="text-center mb-4">You might be interested in</h3>
          <div className="row">
            {[
              { title: 'Browse Properties', link: '/listing' },
              { title: 'About Us', link: '/about' },
              { title: 'Contact Us', link: '/contact' },
            ].map((item, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <Link to={item.link} className="suggestion__card p-4 text-center text-decoration-none border rounded bg-white">
                  <h5 className="text-primary">{item.title}</h5>
                  <p className="text-muted small">Click to visit this page</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
