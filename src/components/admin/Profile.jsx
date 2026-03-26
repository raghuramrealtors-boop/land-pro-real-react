function Profile() {
  return (
    <div className="admin-profile-page">
      <section className="profile__section section--padding">
        <div className="container">
          <h1 className="mb-4">My Profile</h1>

          <div className="row">
            <div className="col-lg-8">
              <form className="profile__form">
                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Personal Information</h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-control" placeholder="First name" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Last Name</label>
                        <input type="text" className="form-control" placeholder="Last name" />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email Address</label>
                      <input type="email" className="form-control" placeholder="Email address" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" className="form-control" placeholder="Phone number" />
                    </div>
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Address</h5>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <label className="form-label">Street Address</label>
                      <input type="text" className="form-control" placeholder="Street address" />
                    </div>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">City</label>
                        <input type="text" className="form-control" placeholder="City" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">ZIP Code</label>
                        <input type="text" className="form-control" placeholder="ZIP code" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Change Password</h5>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <label className="form-label">Current Password</label>
                      <input type="password" className="form-control" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">New Password</label>
                      <input type="password" className="form-control" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Confirm Password</label>
                      <input type="password" className="form-control" />
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </form>
            </div>

            <div className="col-lg-4">
              <div className="card mb-4 text-center">
                <div className="card-body">
                  <img
                    src="/assets/img/agent/agent1.jpg"
                    alt="Avatar"
                    className="rounded-circle mb-3"
                    width="100"
                    height="100"
                  />
                  <h5>John Smith</h5>
                  <p className="text-muted">Premium Member</p>
                  <button className="btn btn-sm btn-outline-primary w-100">Change Avatar</button>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Account Stats</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <p className="text-muted small mb-1">Total Properties</p>
                    <h4>24</h4>
                  </div>
                  <div className="mb-3">
                    <p className="text-muted small mb-1">Active Listings</p>
                    <h4>18</h4>
                  </div>
                  <div>
                    <p className="text-muted small mb-1">Total Views</p>
                    <h4>1,234</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
