import React, { useState } from 'react';

function ListingDetails() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    '/assets/img/property/property1.jpg',
    '/assets/img/property/property2.jpg',
    '/assets/img/property/property3.jpg',
  ];

  return (
    <div className="listing__details--page">
      {/* Hero Section with Image Carousel */}
      <section className="listing__hero--section">
        <div className="container-fluid">
          <div className="listing__hero--wrapper">
            <div className="hero__swiper--main">
              <img src={images[currentImageIndex]} alt="Property" className="w-100" />
              <div className="hero__swiper--nav d-flex justify-content-between">
                <button
                  className="hero__nav--btn"
                  onClick={() => setCurrentImageIndex((i) => (i === 0 ? images.length - 1 : i - 1))}
                >
                  ←
                </button>
                <button
                  className="hero__nav--btn"
                  onClick={() => setCurrentImageIndex((i) => (i === images.length - 1 ? 0 : i + 1))}
                >
                  →
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="hero__thumbnail--wrapper d-flex gap-2 mt-3">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx}`}
                  className={`hero__thumbnail ${currentImageIndex === idx ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="listing__details--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Header with Badges */}
              <div className="listing__details--header mb-4">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-success">Featured</span>
                  <span className="badge bg-info">For Sale</span>
                </div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h1 className="listing__details--title mb-2">Beautiful Modern Apartment</h1>
                    <p className="listing__details--location">
                      <svg width="16" height="16" className="me-2">
                        <path d="M8 0a5 5 0 015 5c0 2.76-5 11-5 11s-5-8.24-5-11a5 5 0 015-5z" fill="currentColor" />
                      </svg>
                      New York, NY 10001
                    </p>
                  </div>
                  <div className="text-end">
                    <h2 className="listing__details--price mb-1">$450,000</h2>
                    <p className="text-muted small">Property ID: #12345</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="listing__details--actions d-flex gap-2 mb-4 flex-wrap">
                <button className="btn btn-outline-danger">
                  <svg width="18" height="18" className="me-2">
                    <path d="M9 18a1 1 0 01-.7-.3l-8-8a1 1 0 010-1.4l8-8a1 1 0 011.4 1.4L2.4 9l7.3 7.3a1 1 0 01-1.4 1.4z" fill="currentColor" />
                  </svg>
                  Add to Favorites
                </button>
                <button className="btn btn-outline-primary">Share</button>
              </div>

              {/* Property Features */}
              <div className="listing__features mb-4">
                <h3>Property Features</h3>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="feature__item">
                      <strong>3</strong> Bedrooms
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature__item">
                      <strong>2</strong> Bathrooms
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature__item">
                      <strong>1,200</strong> Square Feet
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="feature__item">Built in <strong>2020</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="listing__description mb-4">
                <h3>About this Property</h3>
                <p>
                  This stunning modern apartment offers the perfect combination of style, comfort, and
                  convenience. Located in the heart of New York City, it features panoramic views of the
                  skyline and is just steps away from world-class dining, shopping, and entertainment.
                </p>
                <p>
                  The open floor plan creates a spacious living environment, while the high-end finishes
                  and state-of-the-art appliances ensure that every detail is perfect.
                </p>
              </div>

              {/* Amenities */}
              <div className="listing__amenities mb-4">
                <h3>Amenities</h3>
                <ul className="amenities__list">
                  <li>✓ Air Conditioning</li>
                  <li>✓ Hardwood Floors</li>
                  <li>✓ Washer/Dryer</li>
                  <li>✓ In-unit Laundry</li>
                  <li>✓ Dishwasher</li>
                  <li>✓ Gym</li>
                  <li>✓ Swimming Pool</li>
                  <li>✓ Concierge Service</li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              {/* Agent/Contact Card */}
              <div className="widget widget__contact--card p-4 border rounded mb-4">
                <div className="contact__card--header mb-3">
                  <img
                    src="/assets/img/agent/agent1.jpg"
                    alt="Agent"
                    className="agent__avatar rounded-circle mb-2"
                    width="80"
                  />
                  <h4>John Smith</h4>
                  <p className="text-muted small">Real Estate Agent</p>
                  <div className="rating small mb-2">★★★★★ (45 reviews)</div>
                </div>

                <form className="contact__form">
                  <input type="text" className="form-control mb-2" placeholder="Your Name" />
                  <input type="email" className="form-control mb-2" placeholder="Your Email" />
                  <textarea className="form-control mb-2" placeholder="Message" rows="3"></textarea>
                  <button type="submit" className="btn btn-primary w-100">
                    Send Inquiry
                  </button>
                </form>

                <div className="contact__info mt-3">
                  <p className="small mb-2">
                    <strong>Phone:</strong> (555) 123-4567
                  </p>
                  <p className="small">
                    <strong>Email:</strong> john@example.com
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="widget widget__info--card p-4 border rounded">
                <h4>Property Information</h4>
                <ul className="info__list small">
                  <li className="mb-2">
                    <strong>Property Type:</strong> Apartment
                  </li>
                  <li className="mb-2">
                    <strong>Status:</strong> For Sale
                  </li>
                  <li className="mb-2">
                    <strong>Price per sqft:</strong> $375
                  </li>
                  <li>
                    <strong>Listed:</strong> 2 weeks ago
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ListingDetails;
