function Index3() {
  return (
    <div className="index3-page">
      <section className="hero__section section--padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-lg-2">
              <h1 className="hero__title mb-3">Explore Premium Properties</h1>
              <p className="hero__subtitle mb-4">
                Access our exclusive collection of high-end properties with premium amenities and locations
              </p>
              <div className="d-flex gap-3">
                <a href="/listing" className="btn btn-primary">
                  Browse Listings
                </a>
                <a href="#" className="btn btn-outline-primary">
                  Learn More
                </a>
              </div>
            </div>
            <div className="col-lg-6 order-lg-1">
              <img src="/assets/img/hero/hero3.jpg" alt="Hero" className="w-100 rounded" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services__section section--padding bg-light">
        <div className="container">
          <h2 className="section__title text-center mb-4">Our Services</h2>
          <div className="row">
            {[
              { title: 'Property Search', desc: 'Advanced search tools to find your perfect home' },
              { title: 'Valuation', desc: 'Professional property valuation and assessment' },
              { title: 'Consultation', desc: 'Expert advice from industry professionals' },
              { title: 'Legal Support', desc: 'Complete legal assistance for transactions' },
            ].map((service, idx) => (
              <div key={idx} className="col-md-6 col-lg-3 mb-4">
                <div className="service__card p-4 bg-white rounded border">
                  <h5 className="mb-2">{service.title}</h5>
                  <p className="text-muted small">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta__section section--padding bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-3">Ready to Find Your Dream Home?</h2>
          <p className="mb-4">Let our experts help you navigate the real estate market</p>
          <a href="/contact" className="btn btn-light">
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}

export default Index3;
