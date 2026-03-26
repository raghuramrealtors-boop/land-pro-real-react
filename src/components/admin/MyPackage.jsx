function MyPackage() {
  return (
    <div className="admin-package-page">
      <section className="package__section section--padding">
        <div className="container">
          <h1 className="mb-4">My Package</h1>

          {/* Current Package */}
          <div className="row mb-5">
            <div className="col-lg-8">
              <div className="card">
                <div className="card-header bg-primary text-white">
                  <h5 className="mb-0">Current Package</h5>
                </div>
                <div className="card-body">
                  <h4>Premium Plan</h4>
                  <p className="text-muted">Active until January 15, 2027</p>
                  <ul className="list-unstyled mb-3">
                    <li className="mb-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-success me-2">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      Unlimited property listings
                    </li>
                    <li className="mb-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-success me-2">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      Featured listings support
                    </li>
                    <li className="mb-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-success me-2">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      Priority customer support
                    </li>
                    <li className="mb-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-success me-2">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      Analytics dashboard
                    </li>
                  </ul>
                  <div className="d-flex gap-2">
                    <button className="btn btn-primary">Renew Now</button>
                    <button className="btn btn-outline-secondary">View Invoice</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div className="col-lg-4">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Package Details</h5>
                </div>
                <div className="card-body">
                  <dl className="row">
                    <dt className="col-sm-6">Plan:</dt>
                    <dd className="col-sm-6">Premium</dd>
                    <dt className="col-sm-6">Monthly Cost:</dt>
                    <dd className="col-sm-6">$99.99</dd>
                    <dt className="col-sm-6">Renewal Date:</dt>
                    <dd className="col-sm-6">Jan 15, 2027</dd>
                    <dt className="col-sm-6">Auto-Renew:</dt>
                    <dd className="col-sm-6">
                      <span className="badge bg-success">On</span>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Available Plans */}
          <h3 className="mb-4">Upgrade Your Plan</h3>
          <div className="row">
            {[
              { name: 'Basic', price: '$29', features: ['10 Listings', 'Basic Support', 'Standard Analytics'] },
              { name: 'Professional', price: '$59', features: ['50 Listings', 'Priority Support', 'Advanced Analytics', 'Featured Listings'] },
              { name: 'Enterprise', price: '$199', features: ['Unlimited Listings', '24/7 Support', 'Full Analytics', 'Premium Features'] },
            ].map((plan) => (
              <div key={plan.name} className="col-md-4 mb-4">
                <div className="card">
                  <div className="card-body text-center">
                    <h5 className="card-title">{plan.name}</h5>
                    <h3 className="text-primary">{plan.price}/mo</h3>
                    <ul className="list-unstyled mb-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="mb-2 small">{feature}</li>
                      ))}
                    </ul>
                    <button className="btn btn-outline-primary w-100">Select Plan</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default MyPackage;
