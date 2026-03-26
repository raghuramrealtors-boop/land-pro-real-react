function Contact() {
  return (
    <div className="contact-page">
      <section className="contact__section section--padding">
        <div className="container">
          <div className="section__heading text-center mb-5">
            <h2 className="section__title">Contact Us</h2>
            <p className="section__description">
              We'd love to hear from you. Get in touch with us about any enquiries you may have.
            </p>
          </div>

          <div className="row">
            {/* Contact Information */}
            <div className="col-lg-4 mb-4">
              <div className="contact__info--card p-4 border rounded mb-4">
                <div className="contact__icon mb-3">
                  <svg width="32" height="32" viewBox="0 0 24 24" className="text-primary">
                    <path
                      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                      stroke="currentColor"
                      fill="none"
                    />
                  </svg>
                </div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>

              <div className="contact__info--card p-4 border rounded mb-4">
                <div className="contact__icon mb-3">
                  <svg width="32" height="32" viewBox="0 0 24 24" className="text-primary">
                    <path
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      stroke="currentColor"
                      fill="none"
                    />
                  </svg>
                </div>
                <h4>Email</h4>
                <p>info@newvilla.com</p>
              </div>

              <div className="contact__info--card p-4 border rounded">
                <div className="contact__icon mb-3">
                  <svg width="32" height="32" viewBox="0 0 24 24" className="text-primary">
                    <path
                      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z"
                      stroke="currentColor"
                      fill="none"
                    />
                    <circle cx="12" cy="10" r="3" stroke="currentColor" fill="none" />
                  </svg>
                </div>
                <h4>Address</h4>
                <p>123 Main Street, New York, NY 10001</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-8">
              <div className="contact__form--wrapper p-4 border rounded">
                <h3 className="mb-4">Send us a Message</h3>
                <form className="contact__form">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Your Name"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your Email"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      placeholder="Your Message"
                      rows="6"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="row mt-5">
            <div className="col-12">
              <div className="contact__map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1686523640396!2d-74.00601592346935!3d40.71282087138067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ0LjIiTiA3NMKwMDAnMjEuNiJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
