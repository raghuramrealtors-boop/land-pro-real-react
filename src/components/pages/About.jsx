function About() {
  return (
    <div className="about-page">
      <section className="about__section section--padding">
        <div className="container">
          {/* About Header */}
          <div className="section__heading text-center mb-5">
            <h2 className="section__title">About Us</h2>
            <p className="section__description">
              Learn about our mission, vision, and commitment to excellence
            </p>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <img src="/assets/img/about/about.jpg" alt="About" className="w-100 rounded mb-4" />
            </div>
            <div className="col-lg-6">
              <h3 className="mb-3">Our Story</h3>
              <p>
                NewVilla Real Estate was founded with a vision to transform the property market by providing
                exceptional service and innovative solutions to our clients. Over the years, we have built a
                strong reputation for integrity, professionalism, and outstanding results.
              </p>
              <p>
                Our team of experienced professionals is dedicated to helping clients achieve their real estate
                goals, whether they are buying, selling, or investing in property. We combine market expertise
                with cutting-edge technology to deliver superior outcomes.
              </p>

              <h3 className="mt-4 mb-3">Our Values</h3>
              <ul className="values__list">
                <li className="mb-2">
                  <strong>Integrity:</strong> We operate with honesty and transparency in all dealings
                </li>
                <li className="mb-2">
                  <strong>Excellence:</strong> We strive for the highest standards in service delivery
                </li>
                <li className="mb-2">
                  <strong>Client Focus:</strong> Your satisfaction is our top priority
                </li>
                <li className="mb-2">
                  <strong>Innovation:</strong> We embrace technology and new approaches to serve you better
                </li>
              </ul>
            </div>
          </div>

          {/* Team Section */}
          <div className="row mt-5 pt-5 border-top">
            <div className="col-12">
              <h2 className="text-center mb-4">Our Team</h2>
              <div className="row">
                {[1, 2, 3, 4].map((member) => (
                  <div key={member} className="col-md-6 col-lg-3 mb-4">
                    <div className="team__card text-center">
                      <img
                        src={`/assets/img/team/team${member}.jpg`}
                        alt={`Team Member`}
                        className="team__img rounded-circle mb-3"
                        width="120"
                        height="120"
                      />
                      <h4>John Smith</h4>
                      <p className="text-muted">Real Estate Agent</p>
                      <div className="social__links">
                        <a href="#" className="text-primary me-2">
                          f
                        </a>
                        <a href="#" className="text-info me-2">
                          t
                        </a>
                        <a href="#" className="text-danger">
                          i
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="row mt-5 pt-5 border-top text-center">
            <div className="col-md-3 mb-4">
              <h3 className="stat__number text-primary">1000+</h3>
              <p className="stat__label">Properties Sold</p>
            </div>
            <div className="col-md-3 mb-4">
              <h3 className="stat__number text-primary">5000+</h3>
              <p className="stat__label">Happy Clients</p>
            </div>
            <div className="col-md-3 mb-4">
              <h3 className="stat__number text-primary">15+</h3>
              <p className="stat__label">Years Experience</p>
            </div>
            <div className="col-md-3 mb-4">
              <h3 className="stat__number text-primary">50+</h3>
              <p className="stat__label">Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
