function ServicesDetails() {
  return (
    <div className="services__details--page">
      <section className="services__details--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Service Image */}
              <img
                src="/assets/img/services/service1.jpg"
                alt="Service"
                className="services__details--thumbnail w-100 rounded mb-4"
              />

              {/* Service Content */}
              <div className="services__details--content">
                <h1 className="mb-3">Property Consultation Services</h1>
                <p className="lead">
                  Expert guidance and professional consultation to help you make the best real estate
                  decisions.
                </p>

                <p>
                  Our team of experienced consultants is dedicated to providing comprehensive guidance
                  throughout your real estate journey. Whether you're buying, selling, or investing in
                  property, we offer personalized services tailored to your specific needs.
                </p>

                <h3 className="mt-4 mb-3">Our Approach</h3>
                <p>
                  We combine market expertise with advanced technology to provide you with accurate information
                  and strategic insights. Our consultants take time to understand your goals, preferences, and
                  budget constraints before making recommendations.
                </p>
              </div>

              {/* Info Block with Video */}
              <div className="services__details--media my-4 position-relative">
                <img
                  src="/assets/img/services/service-detail.jpg"
                  alt="Service Details"
                  className="w-100 rounded"
                />
                <button
                  className="position-absolute top-50 start-50 translate-middle btn btn-success rounded-circle"
                  style={{ width: '60px', height: '60px' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>

              {/* Benefits Checklist */}
              <div className="services__details--ui__content my-4">
                <h3 className="mb-3">Key Benefits</h3>
                <ul className="services__details--ui__desc">
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Access to exclusive property listings
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Professional market analysis
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Personalized investment strategies
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Legal and financial guidance
                  </li>
                </ul>
              </div>

              {/* Description */}
              <p>
                Our consultation process is transparent and collaborative. We believe in building long-term
                relationships with our clients and take pride in helping them achieve their real estate
                objectives with confidence and peace of mind.
              </p>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              {/* Services Categories */}
              <div className="widget widget__categories p-4 border rounded mb-4">
                <h4 className="mb-3">Services</h4>
                <ul className="services__categories--items list-unstyled">
                  <li className="mb-2">
                    <a href="/services-details" className="services__categories--link text-decoration-none">
                      Property Consultation
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/services-details" className="services__categories--link text-decoration-none">
                      Property Valuation
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/services-details" className="services__categories--link text-decoration-none">
                      Investment Advisory
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/services-details" className="services__categories--link text-decoration-none">
                      Property Management
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/services-details" className="services__categories--link text-decoration-none">
                      Lease Negotiation
                    </a>
                  </li>
                </ul>
              </div>

              {/* Opening Hours */}
              <div className="widget widget__timing--wrapper p-4 border rounded mb-4">
                <h4 className="mb-3">Service Hours</h4>
                <div className="widget__timing--inner">
                  <ul className="timing__list list-unstyled small">
                    <li className="mb-2 d-flex justify-content-between">
                      <span>Monday - Friday:</span>
                      <strong>9:00 AM - 6:00 PM</strong>
                    </li>
                    <li className="mb-2 d-flex justify-content-between">
                      <span>Saturday:</span>
                      <strong>10:00 AM - 4:00 PM</strong>
                    </li>
                    <li className="d-flex justify-content-between">
                      <span>Sunday:</span>
                      <strong>Closed</strong>
                    </li>
                  </ul>
                </div>
                <button className="btn btn-primary w-100 mt-3 btn-sm">Book Consultation</button>
              </div>

              {/* Image Gallery */}
              <div className="widget widget__img--gallery p-4 border rounded">
                <h4 className="mb-3">Gallery</h4>
                <div className="gallery__items">
                  <a href="#" className="gallery__item mb-3 d-block">
                    <img src="/assets/img/services/gallery1.jpg" alt="Gallery" className="w-100 rounded" />
                    <h6 className="mt-2 mb-0">Modern Office Space</h6>
                  </a>
                  <a href="#" className="gallery__item d-block">
                    <img src="/assets/img/services/gallery2.jpg" alt="Gallery" className="w-100 rounded" />
                    <h6 className="mt-2 mb-0">Luxury Residence</h6>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="row mt-5 pt-5 border-top">
            <div className="col-12 text-center">
              <h4 className="mb-3">Follow Us</h4>
              <div className="d-flex gap-3 justify-content-center">
                <a
                  href="#"
                  className="social__link text-primary text-decoration-none"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="social__link text-info text-decoration-none"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="social__link text-danger text-decoration-none"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="social__link text-secondary text-decoration-none"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesDetails;
