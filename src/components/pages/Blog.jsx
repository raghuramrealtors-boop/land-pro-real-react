function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Finding Your Dream Home',
      excerpt:
        'Searching for a home can be overwhelming. Here are 10 essential tips to help you find the perfect property...',
      author: 'John Smith',
      comments: 12,
      readTime: '5 min',
      image: '/assets/img/blog/blog1.jpg',
      date: 'Mar 25, 2026',
    },
    {
      id: 2,
      title: 'Real Estate Market Trends 2026',
      excerpt:
        'The real estate market continues to evolve. Let\'s explore the key trends shaping the industry this year...',
      author: 'Jane Doe',
      comments: 8,
      readTime: '7 min',
      image: '/assets/img/blog/blog2.jpg',
      date: 'Mar 20, 2026',
    },
    {
      id: 3,
      title: 'Home Investment Guide for Beginners',
      excerpt:
        'Thinking about investing in real estate? This comprehensive guide will help you get started on the right foot...',
      author: 'Mike Johnson',
      comments: 15,
      readTime: '8 min',
      image: '/assets/img/blog/blog3.jpg',
      date: 'Mar 15, 2026',
    },
    {
      id: 4,
      title: 'Interior Design Trends for Modern Homes',
      excerpt:
        'Discover the latest interior design trends that can help you create a stunning and functional living space...',
      author: 'Sarah Williams',
      comments: 20,
      readTime: '6 min',
      image: '/assets/img/blog/blog4.jpg',
      date: 'Mar 10, 2026',
    },
    {
      id: 5,
      title: 'Sustainable Living: Eco-Friendly Homes',
      excerpt:
        'Learn how to build and maintain eco-friendly homes that reduce your carbon footprint and save money...',
      author: 'David Brown',
      comments: 10,
      readTime: '7 min',
      image: '/assets/img/blog/blog5.jpg',
      date: 'Mar 5, 2026',
    },
    {
      id: 6,
      title: 'Neighborhood Guide: Best Places to Live',
      excerpt:
        'Explore the best neighborhoods in the city with our comprehensive guide covering amenities and lifestyle...',
      author: 'Emily Davis',
      comments: 18,
      readTime: '9 min',
      image: '/assets/img/blog/blog6.jpg',
      date: 'Feb 28, 2026',
    },
  ];

  return (
    <div className="blog__page">
      <section className="blog__page--section section--padding">
        <div className="container">
          <div className="row">
            {/* Main Blog Content */}
            <div className="col-lg-8">
              <div className="blog__items--wrapper">
                {blogPosts.map((post, index) => (
                  <article
                    key={post.id}
                    className="blog__items mb-5"
                    data-aos="fade-up"
                    data-aos-delay={index * 50}
                  >
                    {/* Blog Thumbnail */}
                    <a href={`/blog-details`} className="blog__thumbnail mb-3 d-block">
                      <img src={post.image} alt={post.title} className="w-100" />
                      <div className="blog__date--badge">{post.date}</div>
                    </a>

                    {/* Blog Content */}
                    <div className="blog__content">
                      {/* Blog Metadata */}
                      <div className="blog__meta d-flex gap-3 mb-2 small text-muted flex-wrap">
                        <span className="d-flex align-items-center">
                          <svg width="14" height="14" className="me-1" viewBox="0 0 24 24">
                            <path d="M12 12a5 5 0 110-10 5 5 0 010 10z" fill="currentColor" />
                          </svg>
                          {post.author}
                        </span>
                        <span className="d-flex align-items-center">
                          <svg width="14" height="14" className="me-1" viewBox="0 0 24 24">
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" fill="currentColor" />
                          </svg>
                          {post.comments} Comments
                        </span>
                        <span>{post.readTime} read</span>
                      </div>

                      {/* Blog Title */}
                      <h2 className="blog__content--title mb-3">
                        <a href={`/blog-details`} className="text-decoration-none">
                          {post.title}
                        </a>
                      </h2>

                      {/* Blog Description */}
                      <p className="blog__desc mb-3">{post.excerpt}</p>

                      {/* Read More Button */}
                      <a href={`/blog-details`} className="blog__link--btn d-inline-flex align-items-center">
                        Read More
                        <svg width="16" height="16" className="ms-2" viewBox="0 0 24 24">
                          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" fill="none" />
                        </svg>
                      </a>
                    </div>
                  </article>
                ))}
              </div>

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
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              {/* Admin Profile Widget */}
              <div className="widget widget__admin--profile p-4 border rounded mb-4 text-center">
                <img
                  src="/assets/img/agent/agent1.jpg"
                  alt="Admin"
                  className="rounded-circle mb-3"
                  width="100"
                />
                <h4 className="mb-1">John Smith</h4>
                <p className="text-muted small mb-2">Blog Author</p>
                <div className="rating mb-3">
                  <span className="text-warning">★★★★★</span>
                  <span className="small text-muted ms-2">(45 reviews)</span>
                </div>
                <p className="small mb-3">
                  Passionate real estate expert with 10+ years of experience helping clients find their
                  dream homes.
                </p>
                <a href="mailto:john@example.com" className="btn btn-sm btn-primary w-100">
                  Contact Me
                </a>
              </div>

              {/* Categories Widget */}
              <div className="widget widget__categories p-4 border rounded mb-4">
                <h4 className="mb-3">Categories</h4>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none">
                      Real Estate Tips (12)
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none">
                      Market Trends (8)
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none">
                      Investment Guide (5)
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="#" className="text-decoration-none">
                      Interior Design (6)
                    </a>
                  </li>
                </ul>
              </div>

              {/* Recent Posts Widget */}
              <div className="widget widget__recent--posts p-4 border rounded">
                <h4 className="mb-3">Recent Posts</h4>
                <ul className="list-unstyled">
                  {blogPosts.slice(0, 3).map((post) => (
                    <li key={post.id} className="mb-3 pb-3 border-bottom">
                      <a href="/blog-details" className="text-decoration-none small d-block mb-1">
                        {post.title}
                      </a>
                      <span className="text-muted tiny">{post.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
