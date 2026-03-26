function Dashboard() {
  return (
    <div className="admin-dashboard-page">
      <section className="dashboard__section section--padding">
        <div className="container-fluid">
          <h1 className="mb-4">Dashboard</h1>

          {/* Stats Cards */}
          <div className="row mb-4">
            {[
              { label: 'Total Properties', value: '24', icon: '🏠' },
              { label: 'Active Listings', value: '18', icon: '📋' },
              { label: 'Views This Month', value: '1,250', icon: '👁️' },
              { label: 'Inquiries', value: '42', icon: '💬' },
            ].map((stat, idx) => (
              <div key={idx} className="col-md-6 col-lg-3 mb-4">
                <div className="stat__card p-4 bg-white border rounded">
                  <div className="stat__icon mb-2 fs-3">{stat.icon}</div>
                  <p className="text-muted small mb-1">{stat.label}</p>
                  <h4 className="text-primary">{stat.value}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="row">
            {/* Recent Properties */}
            <div className="col-lg-8">
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Recent Properties</h5>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Property</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Price</th>
                        <th>Views</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3, 4, 5].map((item) => (
                        <tr key={item}>
                          <td>Modern Apartment</td>
                          <td>Residential</td>
                          <td>
                            <span className="badge bg-success">Active</span>
                          </td>
                          <td>$450,000</td>
                          <td>234</td>
                          <td>
                            <button className="btn btn-sm btn-outline-primary">Edit</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="col-lg-4">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Quick Actions</h5>
                </div>
                <div className="card-body">
                  <a href="/admin/create-listing" className="btn btn-primary w-100 mb-2">
                    Create New Listing
                  </a>
                  <a href="/admin/my-properties" className="btn btn-outline-primary w-100 mb-2">
                    View All Properties
                  </a>
                  <a href="/admin/chat" className="btn btn-outline-primary w-100">
                    Check Messages
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
