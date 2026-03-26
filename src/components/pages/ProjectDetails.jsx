function ProjectDetails() {
  return (
    <div className="project__details--page">
      <section className="project__details--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Featured Image */}
              <img
                src="/assets/img/project/project1.jpg"
                alt="Project"
                className="project__details--thumbnail w-100 rounded mb-4"
              />

              {/* Project Title */}
              <h1 className="project__details--title mb-3">Modern Luxury Apartments Development</h1>

              {/* Description */}
              <p className="lead mb-3">
                A stunning residential project featuring state-of-the-art design and sustainable living
                spaces in the heart of the city.
              </p>
              <p>
                This ambitious project represents the pinnacle of modern urban living, combining luxury
                aesthetics with practical functionality. The development includes 150 apartments ranging from
                studio units to spacious three-bedroom penthouses, each designed to maximize comfort and
                convenience.
              </p>

              {/* Features List */}
              <div className="project__details--ui__content my-4">
                <h3 className="mb-3">Key Features</h3>
                <ul className="project__details--ui__desc">
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Sustainable energy-efficient design
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    World-class gym and wellness center
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Rooftop gardens and outdoor spaces
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    24/7 security and concierge services
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Smart home automation
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Underground parking facilities
                  </li>
                </ul>
              </div>

              {/* Additional Content */}
              <div className="project__description mb-4">
                <h3 className="mb-3">Project Details</h3>
                <p>
                  The project is strategically located near public transportation, shopping centers, and
                  excellent schools. The architectural design seamlessly blends contemporary style with
                  practical living spaces, ensuring that residents enjoy both beauty and functionality.
                </p>
                <p>
                  Each apartment features premium finishes, high-quality appliances, and floor-to-ceiling
                  windows that provide abundant natural light and stunning views of the surrounding cityscape.
                </p>
              </div>
            </div>

            {/* Sidebar Info Widget */}
            <div className="col-lg-4">
              <div className="widget widget__project--info p-4 border rounded">
                <h4 className="mb-3">Project Information</h4>

                {/* Client */}
                <div className="project__details--meta mb-3 pb-3 border-bottom">
                  <strong>Client:</strong>
                  <p className="mb-0 mt-1">Urban Development Inc.</p>
                </div>

                {/* Categories */}
                <div className="project__details--meta mb-3 pb-3 border-bottom">
                  <strong>Categories:</strong>
                  <ul className="project__details--meta__list list-unstyled mt-2">
                    <li>
                      <a href="#" className="text-decoration-none">
                        Residential
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-decoration-none">
                        Modern Design
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-decoration-none">
                        Urban Development
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Project Name */}
                <div className="project__details--meta mb-3 pb-3 border-bottom">
                  <strong>Project Name:</strong>
                  <p className="mb-0 mt-1">Modern Luxury Apartments</p>
                </div>

                {/* CTA */}
                <button className="btn btn-primary w-100 mb-3">Need This Project?</button>

                {/* Address */}
                <div className="project__details--info__list mb-3 pb-3 border-bottom">
                  <strong>Address:</strong>
                  <p className="small mb-0 mt-1">123 Main Street, New York, NY 10001</p>
                </div>

                {/* Contact */}
                <div className="project__details--info__list mb-3 pb-3 border-bottom">
                  <strong>Contact Info:</strong>
                  <p className="small mb-1 mt-1">
                    <svg width="14" height="14" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        stroke="currentColor"
                        fill="none"
                      />
                    </svg>
                    info@example.com
                  </p>
                  <p className="small mb-0">
                    <svg width="14" height="14" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                        stroke="currentColor"
                        fill="none"
                      />
                    </svg>
                    +1 (555) 123-4567
                  </p>
                </div>

                {/* Opening Hours */}
                <div className="project__details--info__list">
                  <strong>Opening Hours:</strong>
                  <ul className="list-unstyled small mt-2">
                    <li className="mb-1">Monday - Friday: 9:00 AM - 6:00 PM</li>
                    <li className="mb-1">Saturday: 10:00 AM - 4:00 PM</li>
                    <li>Sunday: Closed</li>
                  </ul>
                </div>

                {/* Social Links */}
                <div className="mt-4 pt-3 border-top">
                  <strong>Follow Us:</strong>
                  <div className="d-flex gap-2 mt-2">
                    <a
                      href="#"
                      className="text-primary text-decoration-none"
                    >
                      Facebook
                    </a>
                    <a
                      href="#"
                      className="text-info text-decoration-none"
                    >
                      Twitter
                    </a>
                    <a
                      href="#"
                      className="text-danger text-decoration-none"
                    >
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProjectDetails;
