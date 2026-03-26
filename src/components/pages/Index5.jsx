function Index5() {
  return (
    <div className="index5-page">
      <section className="hero__section section--padding">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="hero__title mb-3">Invest in Your Future</h1>
              <p className="hero__subtitle mb-4">
                Make smart real estate investment decisions with our expert guidance and market insights
              </p>
              <button className="btn btn-primary btn-lg">Start Exploring</button>
            </div>
            <div className="col-lg-6">
              <img src="/assets/img/hero/hero5.jpg" alt="Hero" className="w-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="opportunities__section section--padding bg-light">
        <div className="container">
          <h2 className="section__title text-center mb-4">Investment Opportunities</h2>
          <div className="row">
            {[
              { type: 'Residential', growth: '+12% annually', properties: 450 },
              { type: 'Commercial', growth: '+18% annually', properties: 280 },
              { type: 'Mixed-Use', growth: '+15% annually', properties: 120 },
            ].map((opp, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <div className="opportunity__card p-4 border rounded bg-white">
                  <h5 className="mb-2">{opp.type}</h5>
                  <p className="text-success fw-bold mb-2">{opp.growth}</p>
                  <p className="text-muted">{opp.properties} Properties Available</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process__section section--padding">
        <div className="container">
          <h2 className="section__title text-center mb-4">Our Process</h2>
          <div className="row">
            {[
              { step: '1', title: 'Browse', desc: 'Explore our property listings' },
              { step: '2', title: 'Evaluate', desc: 'Get professional valuation' },
              { step: '3', title: 'Inquire', desc: 'Contact our experts' },
              { step: '4', title: 'Invest', desc: 'Close the deal' },
            ].map((item, idx) => (
              <div key={idx} className="col-md-3 mb-4 text-center">
                <div className="process__step">
                  <div
                    className="step__number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{ width: '60px', height: '60px', margin: '0 auto' }}
                  >
                    {item.step}
                  </div>
                  <h5>{item.title}</h5>
                  <p className="text-muted text-small">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Index5;
