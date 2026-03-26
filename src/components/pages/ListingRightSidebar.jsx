function ListingRightSidebar() {
  return (
    <div className="listing-right-sidebar-page">
      <section className="listing__page--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Results Header */}
              <div className="listing__header d-flex justify-content-between align-items-center mb-4">
                <p className="listing__result--text">Showing 1 - 12 of 48 results</p>
                <div className="listing__sort">
                  <select className="form-select">
                    <option>Recently Added</option>
                    <option>Newest</option>
                    <option>Best Seller</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Listings Grid */}
              <div className="row">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="col-md-6 mb-4" data-aos="fade-up">
                    <a href="/listing-details" className="property__card text-decoration-none">
                      <div className="property__image--wrapper position-relative overflow-hidden">
                        <img
                          src={`/assets/img/property/property${item}.jpg`}
                          alt="Property"
                          className="w-100"
                        />
                        <span className="property__badge badge bg-success position-absolute top-0 end-0 m-2">
                          Featured
                        </span>
                      </div>
                      <div className="property__info p-3">
                        <h5 className="mb-1">Luxury Apartment</h5>
                        <p className="text-secondary small mb-2">
                          <svg width="14" height="14" className="me-1">
                            <path d="M7 0a5 5 0 15 10 0 5z" fill="currentColor" />
                          </svg>
                          Los Angeles, CA
                        </p>
                        <div className="property__meta--small small text-muted mb-2">
                          <span>4 Beds</span> • <span>3 Baths</span> • <span>2000 sqft</span>
                        </div>
                        <span className="property__price text-primary fw-bold">$750,000</span>
                      </div>
                    </a>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <nav className="pagination mt-5">
                <ul className="pagination__wrapper d-flex justify-content-center gap-2">
                  <li>
                    <a href="#" className="pagination__link btn btn-outline-primary btn-sm">
                      Prev
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link btn btn-primary btn-sm">
                      1
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link btn btn-outline-primary btn-sm">
                      2
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link btn btn-outline-primary btn-sm">
                      3
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link btn btn-outline-primary btn-sm">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Sidebar with Filters */}
            <div className="col-lg-4">
              <aside className="listing__sidebar">
                {/* Search Filter */}
                <div className="widget widget__search mb-4">
                  <input
                    type="text"
                    className="widget__search--input form-control"
                    placeholder="Search properties..."
                  />
                </div>

                {/* Property Types */}
                <div className="widget widget__catagories mb-4">
                  <h4 className="widget__title mb-3">Property Type</h4>
                  <ul className="widget__catagories--wrapper list-unstyled">
                    <li className="widget__catagories--items mb-2">
                      <input type="checkbox" id="type1" className="form-check-input" />
                      <label htmlFor="type1" className="ms-2">
                        Apartment
                      </label>
                    </li>
                    <li className="widget__catagories--items mb-2">
                      <input type="checkbox" id="type2" className="form-check-input" />
                      <label htmlFor="type2" className="ms-2">
                        House
                      </label>
                    </li>
                    <li className="widget__catagories--items mb-2">
                      <input type="checkbox" id="type3" className="form-check-input" />
                      <label htmlFor="type3" className="ms-2">
                        Commercial
                      </label>
                    </li>
                    <li className="widget__catagories--items">
                      <input type="checkbox" id="type4" className="form-check-input" />
                      <label htmlFor="type4" className="ms-2">
                        Villa
                      </label>
                    </li>
                  </ul>
                </div>

                {/* Price Range */}
                <div className="widget widget__price--filtering mb-4">
                  <h4 className="widget__title mb-3">Price Range</h4>
                  <div className="price__filter--wrapper">
                    <input
                      type="number"
                      placeholder="Min"
                      className="form-control mb-2 price__input"
                    />
                    <input type="number" placeholder="Max" className="form-control price__input" />
                  </div>
                </div>

                {/* Location */}
                <div className="widget widget__location mb-4">
                  <h4 className="widget__title mb-3">Location</h4>
                  <ul className="widget__location--wrapper list-unstyled">
                    <li className="widget__location--items mb-2">
                      <input type="checkbox" id="loc1" className="form-check-input" />
                      <label htmlFor="loc1" className="ms-2">
                        New York
                      </label>
                    </li>
                    <li className="widget__location--items mb-2">
                      <input type="checkbox" id="loc2" className="form-check-input" />
                      <label htmlFor="loc2" className="ms-2">
                        Los Angeles
                      </label>
                    </li>
                    <li className="widget__location--items mb-2">
                      <input type="checkbox" id="loc3" className="form-check-input" />
                      <label htmlFor="loc3" className="ms-2">
                        Chicago
                      </label>
                    </li>
                    <li className="widget__location--items">
                      <input type="checkbox" id="loc4" className="form-check-input" />
                      <label htmlFor="loc4" className="ms-2">
                        Miami
                      </label>
                    </li>
                  </ul>
                </div>

                {/* Featured Listings Widget */}
                <div className="widget widget__featured mb-4">
                  <h4 className="widget__title mb-3">Featured</h4>
                  <ul className="widget__featured--wrapper list-unstyled">
                    {[1, 2].map((i) => (
                      <li key={i} className="widget__featured--items mb-3 pb-3 border-bottom">
                        <a href="/listing-details" className="text-decoration-none">
                          <img src={`/assets/img/property/property${i}.jpg`} alt="Featured" className="w-100 rounded mb-2" />
                          <div className="widget__featured--content">
                            <h6 className="mb-1">Beautiful Property</h6>
                            <span className="price text-primary fw-bold">$500,000</span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ListingRightSidebar;
