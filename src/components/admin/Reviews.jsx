function Reviews() {
  return (
    <div className="admin-reviews-page">
      <section className="reviews__section section--padding">
        <div className="container">
          <h1 className="mb-4">Reviews</h1>

          <div className="row mb-4">
            <div className="col-lg-8">
              {/* Reviews List */}
              <div className="reviews__list">
                {[1, 2, 3, 4, 5].map((review) => (
                  <div key={review} className="review__item card mb-3">
                    <div className="card-body">
                      <div className="d-flex gap-3 mb-3">
                        <img src="/assets/img/agent/agent1.jpg" alt="Reviewer" className="rounded-circle" width="50" height="50" />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-0">Client Name</h6>
                              <small className="text-muted">2 days ago</small>
                            </div>
                            <div className="rating">
                              <span className="text-warning">★★★★★</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="mb-2">
                        "Excellent service! The agent was very professional and helped me find the perfect
                        property. Highly recommended!"
                      </p>
                      <div className="review__property small text-muted">
                        For: Modern Apartment at 123 Main St
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Summary */}
            <div className="col-lg-4">
              <div className="reviews__summary card">
                <div className="card-header">
                  <h5 className="mb-0">Your Rating</h5>
                </div>
                <div className="card-body text-center">
                  <div className="rating mb-3 fs-4">
                    <span className="text-warning">★★★★★</span>
                  </div>
                  <h3 className="text-primary mb-2">4.8</h3>
                  <p className="text-muted">Based on 28 reviews</p>

                  <div className="mt-4">
                    <div className="mb-2">
                      <div className="d-flex justify-content-between mb-1 small">
                        <span>5 Stars</span>
                        <span>24</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar" style={{ width: '86%' }}></div>
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="d-flex justify-content-between mb-1 small">
                        <span>4 Stars</span>
                        <span>3</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar" style={{ width: '11%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="d-flex justify-content-between mb-1 small">
                        <span>3 Stars</span>
                        <span>1</span>
                      </div>
                      <div className="progress">
                        <div className="progress-bar" style={{ width: '3%' }}></div>
                      </div>
                    </div>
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

export default Reviews;
