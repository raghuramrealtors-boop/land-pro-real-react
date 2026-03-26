function SavedSearch() {
  return (
    <div className="admin-saved-search-page">
      <section className="saved__search--section section--padding">
        <div className="container">
          <h1 className="mb-4">Saved Searches</h1>

          <div className="row">
            <div className="col-lg-8">
              <div className="saved__searches--list">
                {[1, 2, 3, 4].map((search) => (
                  <div key={search} className="card mb-3">
                    <div className="card-body d-flex justify-content-between align-items-center">
                      <div>
                        <h5 className="mb-1">Modern Apartments in NYC</h5>
                        <p className="text-muted small mb-0">
                          3 Bedrooms • $300,000 - $500,000 • New York, NY • Saved 2 weeks ago
                        </p>
                      </div>
                      <div>
                        <span className="badge bg-success me-2">2 New</span>
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary">View</button>
                          <button className="btn btn-outline-danger">Delete</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Create New Search</h5>
                </div>
                <div className="card-body">
                  <form>
                    <div className="mb-3">
                      <label className="form-label">Search Name</label>
                      <input type="text" className="form-control" placeholder="e.g., Downtown Condos" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Location</label>
                      <input type="text" className="form-control" placeholder="Enter location" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Property Type</label>
                      <select className="form-select">
                        <option>All Types</option>
                        <option>Apartment</option>
                        <option>House</option>
                        <option>Commercial</option>
                      </select>
                    </div>
                    <div className="row">
                      <div className="col-6">
                        <label className="form-label">Min Price</label>
                        <input type="number" className="form-control" placeholder="Min" />
                      </div>
                      <div className="col-6">
                        <label className="form-label">Max Price</label>
                        <input type="number" className="form-control" placeholder="Max" />
                      </div>
                    </div>
                    <div className="form-check mt-3 mb-3">
                      <input className="form-check-input" type="checkbox" id="emailAlerts" defaultChecked />
                      <label className="form-check-label" htmlFor="emailAlerts">
                        Email me new listings
                      </label>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                      Save Search
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SavedSearch;
