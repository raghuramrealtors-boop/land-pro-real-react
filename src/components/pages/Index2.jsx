function Index2() {
  return (
    <div className="index2-page">
      <section className="hero__section section--padding bg-light">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="hero__title mb-3">Find Your Dream Property</h1>
              <p className="hero__subtitle mb-4">
                Discover an extensive collection of premium properties in the most desirable locations
              </p>
              <form className="search__form">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Search by location..."
                />
                <button type="submit" className="btn btn-primary">
                  Search Properties
                </button>
              </form>
            </div>
            <div className="col-lg-6">
              <img src="/assets/img/hero/hero2.jpg" alt="Hero" className="w-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="properties__section section--padding">
        <div className="container">
          <h2 className="section__title text-center mb-4">Featured Properties</h2>
          <div className="row">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="col-md-6 col-lg-4 mb-4" data-aos="fade-up">
                <a href="/listing-details" className="property__card text-decoration-none">
                  <img src={`/assets/img/property/property${item}.jpg`} alt="Property" className="w-100" />
                  <div className="property__info p-3">
                    <h5 className="mb-1">Premium Property</h5>
                    <p className="text-secondary small mb-2">New York, NY</p>
                    <span className="property__price text-primary fw-bold">$450,000</span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why__section section--padding bg-light">
        <div className="container">
          <h2 className="section__title text-center mb-4">Why Choose Us</h2>
          <div className="row">
            {[
              { icon: '🏠', title: 'Wide Selection', desc: 'Extensive collection of verified properties' },
              { icon: '💼', title: 'Expert Team', desc: 'Experienced professionals ready to help' },
              { icon: '✅', title: 'Best Prices', desc: 'Competitive pricing and excellent deals' },
              { icon: '🛡️', title: 'Secure', desc: 'Safe and secure transaction process' },
            ].map((item, idx) => (
              <div key={idx} className="col-md-6 col-lg-3 mb-4 text-center">
                <div className="why__card p-4">
                  <div className="why__icon mb-3 fs-1">{item.icon}</div>
                  <h5 className="mb-2">{item.title}</h5>
                  <p className="text-muted small">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Index2;
