function CreateListing() {
  return (
    <div className="admin-create-listing-page">
      <section className="create__listing--section section--padding">
        <div className="container">
          <h1 className="mb-4">Create New Listing</h1>

          <div className="row">
            <div className="col-lg-8">
              <form className="listing__form">
                {/* Basic Information */}
                <div className="form-section mb-4 p-4 border rounded">
                  <h5 className="mb-3">Basic Information</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Property Title</label>
                      <input type="text" className="form-control" placeholder="Enter property title" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Property Type</label>
                      <select className="form-select">
                        <option>Select type</option>
                        <option>Apartment</option>
                        <option>House</option>
                        <option>Commercial</option>
                        <option>Villa</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      placeholder="Describe the property"
                      rows="5"
                    ></textarea>
                  </div>
                </div>

                {/* Location */}
                <div className="form-section mb-4 p-4 border rounded">
                  <h5 className="mb-3">Location</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Address</label>
                      <input type="text" className="form-control" placeholder="Enter address" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">City</label>
                      <input type="text" className="form-control" placeholder="Enter city" />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">State/Province</label>
                      <input type="text" className="form-control" placeholder="Enter state" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">ZIP Code</label>
                      <input type="text" className="form-control" placeholder="Enter zip code" />
                    </div>
                  </div>
                </div>

                {/* Property Details */}
                <div className="form-section mb-4 p-4 border rounded">
                  <h5 className="mb-3">Property Details</h5>
                  <div className="row">
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Bedrooms</label>
                      <input type="number" className="form-control" placeholder="0" />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Bathrooms</label>
                      <input type="number" className="form-control" placeholder="0" />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Square Feet</label>
                      <input type="number" className="form-control" placeholder="0" />
                    </div>
                    <div className="col-md-3 mb-3">
                      <label className="form-label">Year Built</label>
                      <input type="number" className="form-control" placeholder="2000" />
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="form-section mb-4 p-4 border rounded">
                  <h5 className="mb-3">Pricing</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Price</label>
                      <input type="number" className="form-control" placeholder="Enter price" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Status</label>
                      <select className="form-select">
                        <option>For Sale</option>
                        <option>For Rent</option>
                        <option>Sold</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Images */}
                <div className="form-section mb-4 p-4 border rounded">
                  <h5 className="mb-3">Images</h5>
                  <div className="mb-3">
                    <label className="form-label">Upload Images</label>
                    <input type="file" className="form-control" multiple accept="image/*" />
                    <small className="text-muted">You can select multiple images</small>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-lg">
                  Create Listing
                </button>
              </form>
            </div>

            {/* Sidebar Help */}
            <div className="col-lg-4">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Tips for Success</h5>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled">
                    <li className="mb-2">
                      <strong>Use clear photos</strong>
                      <p className="text-muted small">Upload high-quality images from different angles</p>
                    </li>
                    <li className="mb-2">
                      <strong>Detailed description</strong>
                      <p className="text-muted small">Highlight unique features and amenities</p>
                    </li>
                    <li className="mb-2">
                      <strong>Accurate pricing</strong>
                      <p className="text-muted small">Research market rates to price competitively</p>
                    </li>
                    <li>
                      <strong>Quick response</strong>
                      <p className="text-muted small">Answer inquiries promptly to get more interest</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CreateListing;
