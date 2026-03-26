function MyProperties() {
  return (
    <div className="admin-properties-page">
      <section className="my__properties--section section--padding">
        <div className="container">
          <h1 className="mb-4">My Properties</h1>

          <div className="row mb-4">
            <div className="col-md-8">
              <div className="input-group">
                <input type="text" className="form-control" placeholder="Search properties..." />
                <button className="btn btn-outline-primary">Search</button>
              </div>
            </div>
            <div className="col-md-4">
              <a href="/admin/create-listing" className="btn btn-primary w-100">
                Add New Property
              </a>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover border">
              <thead className="table-light">
                <tr>
                  <th>Property</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Price</th>
                  <th>Listed Date</th>
                  <th>Views</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map((item) => (
                  <tr key={item}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img
                          src={`/assets/img/property/property${item}.jpg`}
                          alt="Property"
                          width="40"
                          height="40"
                          className="rounded me-2"
                        />
                        <span>Modern Apartment {item}</span>
                      </div>
                    </td>
                    <td>Residential</td>
                    <td>
                      <span className="badge bg-success">Active</span>
                    </td>
                    <td>$450,000</td>
                    <td>Jan 15, 2026</td>
                    <td>342</td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button className="btn btn-outline-primary">Edit</button>
                        <button className="btn btn-outline-danger">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MyProperties;
