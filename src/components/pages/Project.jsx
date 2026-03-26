function Project() {
  const projects = [
    {
      id: 1,
      title: 'Modern Luxury Apartments',
      image: '/assets/img/project/project1.jpg',
      category: 'Residential',
    },
    {
      id: 2,
      title: 'Downtown Business Complex',
      image: '/assets/img/project/project2.jpg',
      category: 'Commercial',
    },
    {
      id: 3,
      title: 'Beachfront Villas',
      image: '/assets/img/project/project3.jpg',
      category: 'Luxury',
    },
    {
      id: 4,
      title: 'Green Office Park',
      image: '/assets/img/project/project4.jpg',
      category: 'Commercial',
    },
    {
      id: 5,
      title: 'Urban Residential Tower',
      image: '/assets/img/project/project5.jpg',
      category: 'Residential',
    },
    {
      id: 6,
      title: 'Mixed-Use Development',
      image: '/assets/img/project/project6.jpg',
      category: 'Mixed-Use',
    },
  ];

  return (
    <div className="project__page">
      <section className="project__section section--padding">
        <div className="container">
          <div className="section__heading text-center mb-5">
            <h2 className="section__title">Our Projects</h2>
            <p className="section__description">
              Explore our portfolio of successful real estate projects
            </p>
          </div>

          <div className="row mb-n40">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="col-lg-6 col-md-6 mb-4"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <a href="/project-details" className="project__card">
                  <div className="project__thumbnail--link position-relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-100 h-100 object-fit-cover"
                    />
                    <div className="project__overlay d-flex align-items-center justify-content-center">
                      <button className="btn btn-light">View Project</button>
                    </div>
                  </div>
                  <div className="project__content p-4">
                    <span className="project__content--meta__tag small text-primary">
                      {project.category}
                    </span>
                    <h3 className="project__content--title mt-2 mb-3">{project.title}</h3>
                    <div className="project__content--link d-flex align-items-center text-primary">
                      Learn More
                      <svg width="16" height="16" className="ms-2" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" fill="none" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Social Media Section */}
          <div className="social__media--area bg-light py-5 mt-5 rounded">
            <div className="text-center">
              <h3 className="mb-4">Follow Us on Social Media</h3>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a href="#" className="social__link btn btn-outline-primary rounded-circle" style={{ width: '50px', height: '50px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="#" className="social__link btn btn-outline-info rounded-circle" style={{ width: '50px', height: '50px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
                  </svg>
                </a>
                <a href="#" className="social__link btn btn-outline-danger rounded-circle" style={{ width: '50px', height: '50px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 1.558-4.892 2.099-.144 6.783-.144 8.883 0 1.271.156 1.538 1.27 1.558 4.892-.017 3.629-.285 4.736-1.558 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Project;
