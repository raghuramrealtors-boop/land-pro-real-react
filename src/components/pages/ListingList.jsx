import React, { useState } from 'react';

const ListingList = () => {
  const [viewMode, setViewMode] = useState('list');

  return (
    <div className="listing__page">
      <section className="listing__page--section section--padding">
        <div className="container">
          <div className="row">
            {/* Sidebar Filters */}
            <div className="col-lg-4 order-lg-1 order-2">
              <aside className="listing__sidebar">
                {/* Search Filter */}
                <div className="widget widget__search">
                  <input
                    type="text"
                    className="widget__search--input"
                    placeholder="Search listing..."
                  />
                </div>

                {/* Categories Filter */}
                <div className="widget widget__catagories">
                  <h3 className="widget__title">Categories</h3>
                  <ul className="widget__catagories--wrapper">
                    <li className="widget__catagories--items">
                      <input type="checkbox" id="category1" />
                      <label htmlFor="category1">Apartment</label>
                    </li>
                    <li className="widget__catagories--items">
                      <input type="checkbox" id="category2" />
                      <label htmlFor="category2">House</label>
                    </li>
                    <li className="widget__catagories--items">
                      <input type="checkbox" id="category3" />
                      <label htmlFor="category3">Commercial</label>
                    </li>
                    <li className="widget__catagories--items">
                      <input type="checkbox" id="category4" />
                      <label htmlFor="category4">Villa</label>
                    </li>
                  </ul>
                </div>

                {/* Price Filter */}
                <div className="widget widget__price--filtering">
                  <h3 className="widget__title">Price Range</h3>
                  <div className="price__filter--wrapper">
                    <input type="text" placeholder="Min" className="price__input" />
                    <input type="text" placeholder="Max" className="price__input" />
                  </div>
                </div>

                {/* Location Filter */}
                <div className="widget widget__location">
                  <h3 className="widget__title">Location</h3>
                  <ul className="widget__location--wrapper">
                    <li className="widget__location--items">
                      <input type="checkbox" id="location1" />
                      <label htmlFor="location1">New York</label>
                    </li>
                    <li className="widget__location--items">
                      <input type="checkbox" id="location2" />
                      <label htmlFor="location2">Los Angeles</label>
                    </li>
                    <li className="widget__location--items">
                      <input type="checkbox" id="location3" />
                      <label htmlFor="location3">Chicago</label>
                    </li>
                  </ul>
                </div>

                {/* Featured Listings */}
                <div className="widget widget__featured">
                  <h3 className="widget__title">Featured</h3>
                  <ul className="widget__featured--wrapper">
                    <li className="widget__featured--items">
                      <a href="/listing-details" className="widget__featured--link">
                        <img src="/assets/img/property/property1.jpg" alt="Featured" />
                        <div className="widget__featured--content">
                          <h4>Beautiful House</h4>
                          <span className="price">$250,000</span>
                        </div>
                      </a>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>

            {/* Main Content */}
            <div className="col-lg-8 order-lg-2 order-1">
              {/* Header with Sort */}
              <div className="listing__header d-flex justify-content-between align-items-center mb-4">
                <p className="listing__result--text">Showing 1 - 12 of 48 results</p>
                <div className="listing__sort">
                  <select className="sort__dropdown">
                    <option>Recently Added</option>
                    <option>Newest</option>
                    <option>Best Seller</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* View Toggle */}
              <div className="listing__view--toggle d-flex gap-2 mb-4">
                <button
                  className={`listing__tab--btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 3h18v2H3V3zm0 8h18v2H3v-2zm0 8h18v2H3v-2z" />
                  </svg>
                  List
                </button>
                <button
                  className={`listing__tab--btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
                  </svg>
                  Grid
                </button>
              </div>

              {/* List View Content */}
              {viewMode === 'list' && (
                <div className="listing__main--content">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="listing__item mb-4" data-aos="fade-up">
                      <div className="listing__card d-flex gap-3">
                        <img
                          src={`/assets/img/property/property${item}.jpg`}
                          alt={`Property ${item}`}
                          className="listing__card--img"
                        />
                        <div className="listing__card--content flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h4 className="listing__card--title mb-1">Modern Apartment</h4>
                              <p className="listing__card--location text-muted">
                                <svg width="14" height="14" className="me-1">
                                  <path d="M7 0a5 5 0 15 10 0 5z" fill="currentColor" />
                                </svg>
                                New York, NY
                              </p>
                            </div>
                            <span className="listing__card--price">$450,000</span>
                          </div>
                          <p className="listing__card--desc text-secondary mb-3">
                            Beautiful apartment with modern amenities and stunning city views...
                          </p>
                          <div className="listing__card--meta d-flex gap-3 small text-muted">
                            <span>
                              <strong>3</strong> Beds
                            </span>
                            <span>
                              <strong>2</strong> Baths
                            </span>
                            <span>
                              <strong>1200</strong> sqft
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Grid View Content */}
              {viewMode === 'grid' && (
                <div className="row">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="col-md-6 mb-4" data-aos="fade-up">
                      <div className="property__card">
                        <img src={`/assets/img/property/property${item}.jpg`} alt="Property" />
                        <div className="property__badge">Featured</div>
                        <div className="property__info p-3">
                          <h5 className="mb-1">Modern Apartment</h5>
                          <p className="text-secondary small mb-2">New York, NY</p>
                          <span className="property__price">$450,000</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <nav className="pagination mt-5">
                <ul className="pagination__wrapper d-flex justify-content-center gap-2">
                  <li>
                    <a href="#" className="pagination__link">
                      Prev
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link active">
                      1
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link">
                      2
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link">
                      3
                    </a>
                  </li>
                  <li>
                    <a href="#" className="pagination__link">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ListingList;
