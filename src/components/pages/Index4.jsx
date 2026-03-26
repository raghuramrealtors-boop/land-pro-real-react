function Index4() {
  return (
    <div className="index4-page">
      <section className="hero__section section--padding bg-dark text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="hero__title mb-3 text-white">Luxury Properties Await</h1>
              <p className="hero__subtitle mb-4 text-light">
                Discover exclusive real estate opportunities in prime locations
              </p>
              <div className="hero__stats d-flex gap-5">
                <div>
                  <h4 className="text-primary">1000+</h4>
                  <p className="small">Properties Listed</p>
                </div>
                <div>
                  <h4 className="text-primary">5000+</h4>
                  <p className="small">Happy Clients</p>
                </div>
                <div>
                  <h4 className="text-primary">50+</h4>
                  <p className="small">Agents</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img src="/assets/img/hero/hero4.jpg" alt="Hero" className="w-100 rounded" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials__section section--padding">
        <div className="container">
          <h2 className="section__title text-center mb-4">What Our Clients Say</h2>
          <div className="row">
            {[1, 2, 3].map((item) => (
              <div key={item} className="col-lg-4 mb-4">
                <div className="testimonial__card p-4 border rounded">
                  <div className="rating mb-2">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <p className="testimonial__text mb-3">
                    "Excellent service! The team helped me find the perfect property. Highly recommended!"
                  </p>
                  <div className="testimonial__author d-flex align-items-center">
                    <img src={`/assets/img/team/team${item}.jpg`} alt="Client" className="rounded-circle" width="40" height="40" />
                    <div className="ms-2">
                      <h6 className="mb-0">Client Name</h6>
                      <small className="text-muted">Verified Buyer</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter__section section--padding bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 text-center">
              <h2 className="mb-3">Subscribe to Our Newsletter</h2>
              <p className="mb-4">Get latest property updates and real estate tips delivered to your inbox</p>
              <form className="d-flex gap-2">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Index4;
