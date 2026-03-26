function BlogDetails() {
  return (
    <div className="blog__details--page">
      <section className="blog__details--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-lg-8">
              {/* Blog Featured Image */}
              <img
                src="/assets/img/blog/blog1.jpg"
                alt="Blog Post"
                className="blog__details--thumbnail w-100 rounded mb-4"
              />

              {/* Blog Metadata */}
              <div className="blog__meta d-flex gap-3 mb-4 small text-muted flex-wrap">
                <span className="d-flex align-items-center">
                  <svg width="14" height="14" className="me-1" viewBox="0 0 24 24">
                    <path d="M12 12a5 5 0 110-10 5 5 0 010 10z" fill="currentColor" />
                  </svg>
                  By John Smith
                </span>
                <span className="d-flex align-items-center">
                  <svg width="14" height="14" className="me-1" viewBox="0 0 24 24">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" fill="currentColor" />
                  </svg>
                  25 Comments
                </span>
                <span>May 25, 2026</span>
                <span>10 min read</span>
              </div>

              {/* Blog Title */}
              <h1 className="blog__details--title mb-4">10 Tips for Finding Your Dream Home</h1>

              {/* Blog Content */}
              <div className="blog__details--content">
                <p>
                  Searching for a home can be one of the most exciting yet overwhelming experiences in life.
                  With so many options available, it's essential to have a clear strategy and understand what
                  you're looking for. In this comprehensive guide, we'll share 10 proven tips that will help
                  you navigate the real estate market and find the perfect home for your needs.
                </p>

                <h3 className="mt-4 mb-3">1. Define Your Budget</h3>
                <p>
                  Before you start looking at properties, it's crucial to determine how much you can afford to
                  spend. Get pre-approved for a mortgage, and make sure you understand all the costs involved,
                  including property taxes, insurance, and maintenance fees.
                </p>

                <h3 className="mt-4 mb-3">2. Make a Priority List</h3>
                <p>
                  Identify your must-haves versus nice-to-haves. Do you need a certain number of bedrooms? Is
                  a backyard essential? How important is proximity to schools or your workplace? Having clarity
                  on your priorities will help you eliminate unsuitable properties quickly.
                </p>

                {/* Blockquote */}
                <blockquote className="bg-light p-4 my-4 rounded border-start border-primary border-4">
                  <p className="mb-0">
                    "The best time to buy a home is when you find the right property that meets your needs and
                    fits your budget."
                  </p>
                  <footer className="text-muted small mt-2">— Real Estate Expert</footer>
                </blockquote>

                <h3 className="mt-4 mb-3">3. Location, Location, Location</h3>
                <p>
                  The location of your home can significantly impact your quality of life and property value.
                  Research different neighborhoods, visit them at different times of day, and consider factors
                  like commute times, amenities, safety, and future development plans.
                </p>

                <h3 className="mt-4 mb-3">Key Considerations:</h3>
                <ul className="blog__checklist">
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Proximity to public transportation
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Safety and crime rates
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Local schools and parks
                  </li>
                  <li className="mb-2">
                    <svg width="20" height="20" className="me-2" viewBox="0 0 24 24">
                      <path
                        d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        fill="currentColor"
                      />
                    </svg>
                    Future development plans
                  </li>
                </ul>

                <p className="mt-4">
                  These additional tips will further guide you in finding the right property that aligns with
                  your lifestyle and financial goals...
                </p>
              </div>

              {/* Tags */}
              <div className="blog__tags mt-5 pt-4 border-top">
                <strong>Tags:</strong>
                <div className="blog__tag--wrapper mt-3">
                  <a href="#" className="badge bg-light text-dark me-2 mb-2">
                    #RealEstate
                  </a>
                  <a href="#" className="badge bg-light text-dark me-2 mb-2">
                    #HomeBuying
                  </a>
                  <a href="#" className="badge bg-light text-dark me-2 mb-2">
                    #Tips
                  </a>
                  <a href="#" className="badge bg-light text-dark me-2 mb-2">
                    #DreamHome
                  </a>
                </div>
              </div>

              {/* Share Section */}
              <div className="blog__share mt-5 pt-4 border-top">
                <strong>Share:</strong>
                <div className="social__links mt-3 d-flex gap-3">
                  <a href="#" className="social__link text-primary">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a href="#" className="social__link text-info">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
                    </svg>
                  </a>
                  <a href="#" className="social__link text-danger">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 1.558-4.892 2.099-.144 6.783-.144 8.883 0 1.271.156 1.538 1.27 1.558 4.892-.017 3.629-.285 4.736-1.558 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Comments Section */}
              <section className="blog__comment--area mt-5 pt-5 border-top">
                <h3 className="mb-4">Comments (25)</h3>
                <div className="comment__item mb-4 pb-4 border-bottom">
                  <div className="d-flex gap-3">
                    <img
                      src="/assets/img/agent/agent1.jpg"
                      alt="Commenter"
                      className="rounded-circle"
                      width="50"
                      height="50"
                    />
                    <div className="flex-grow-1">
                      <strong>Sarah Johnson</strong>
                      <div className="text-muted small mb-2">2 days ago</div>
                      <p className="mb-2">
                        Great tips! I found my dream home by following these guidelines. The location tip was
                        especially helpful.
                      </p>
                      <a href="#" className="small text-primary">
                        Reply
                      </a>
                    </div>
                  </div>
                </div>

                {/* Comment Form */}
                <div className="comment__form mt-5">
                  <h4 className="mb-4">Leave a Comment</h4>
                  <form>
                    <input type="text" className="form-control mb-3" placeholder="Your Name" />
                    <input type="email" className="form-control mb-3" placeholder="Your Email" />
                    <textarea
                      className="form-control mb-3"
                      placeholder="Your Comment"
                      rows="5"
                    ></textarea>
                    <button type="submit" className="btn btn-primary">
                      Post Comment
                    </button>
                  </form>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              {/* Author Card */}
              <div className="widget widget__author--card p-4 border rounded mb-4 text-center">
                <img
                  src="/assets/img/agent/agent1.jpg"
                  alt="Author"
                  className="rounded-circle mb-3"
                  width="80"
                />
                <h4 className="mb-1">John Smith</h4>
                <p className="text-muted small mb-3">Real Estate Expert & Blogger</p>
                <p className="small mb-3">
                  John has been helping people find their dream homes for over 10 years, combining market
                  expertise with genuine care for clients.
                </p>
                <a href="mailto:john@example.com" className="btn btn-sm btn-primary w-100">
                  Contact Author
                </a>
              </div>

              {/* Recent Posts */}
              <div className="widget widget__recent--posts p-4 border rounded mb-4">
                <h4 className="mb-3">Recent Posts</h4>
                <ul className="list-unstyled">
                  <li className="mb-3 pb-3 border-bottom">
                    <a href="/blog-details" className="text-decoration-none small d-block mb-1">
                      Real Estate Market Trends 2026
                    </a>
                    <span className="text-muted tiny">Mar 20, 2026</span>
                  </li>
                  <li className="mb-3 pb-3 border-bottom">
                    <a href="/blog-details" className="text-decoration-none small d-block mb-1">
                      Home Investment Guide
                    </a>
                    <span className="text-muted tiny">Mar 15, 2026</span>
                  </li>
                  <li>
                    <a href="/blog-details" className="text-decoration-none small d-block mb-1">
                      Eco-Friendly Homes Guide
                    </a>
                    <span className="text-muted tiny">Mar 10, 2026</span>
                  </li>
                </ul>
              </div>

              {/* Newsletter */}
              <div className="widget widget__newsletter p-4 border rounded bg-light">
                <h4 className="mb-3">Subscribe Newsletter</h4>
                <p className="small mb-3">Get latest real estate tips and updates delivered to your inbox.</p>
                <form>
                  <input
                    type="email"
                    className="form-control mb-2"
                    placeholder="Enter your email"
                  />
                  <button type="submit" className="btn btn-primary w-100 btn-sm">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogDetails;
