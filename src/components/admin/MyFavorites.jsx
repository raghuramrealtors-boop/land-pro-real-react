function MyFavorites() {
  return (
    <div className="admin-favorites-page">
      <section className="favorites__section section--padding">
        <div className="container">
          <h1 className="mb-4">My Favorites</h1>

          <div className="row mb-4">
            <div className="col-md-12">
              <p className="text-muted">You have <strong>8</strong> favorite listings</p>
            </div>
          </div>

          <div className="row">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="col-md-6 col-lg-4 mb-4">
                <div className="favorite__card card">
                  <div className="card-img-top position-relative">
                    <img
                      src={`/assets/img/property/property${item}.jpg`}
                      alt="Property"
                      className="w-100"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <button className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2">
                      ♥
                    </button>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title">Modern Apartment</h5>
                    <p className="text-secondary small mb-2">New York, NY</p>
                    <div className="mb-3">
                      <small className="text-muted">3 Beds • 2 Baths • 1200 sqft</small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6 className="text-primary fw-bold mb-0">$450,000</h6>
                      <a href="/listing-details" className="btn btn-sm btn-outline-primary">
                        View
                      </a>
                    </div>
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

export default MyFavorites;
