import { Link } from 'react-router-dom';

function SignUp() {
  return (
    <div className="signup-page">
      <section className="signup__section section--padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="signup__form--wrapper p-5 border rounded shadow-sm">
                <h2 className="text-center mb-4">Create an Account</h2>

                <form className="signup__form">
                  <div className="mb-3">
                    <label htmlFor="fullname" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="fullname"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter password (min 8 characters)"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="confirm_password" className="form-label">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="confirm_password"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="terms"
                      required
                    />
                    <label className="form-check-label" htmlFor="terms">
                      I agree to the Terms and Conditions
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 mb-3">
                    Create Account
                  </button>

                  <div className="text-center">
                    <p className="text-muted">
                      Already have an account?
                      <Link to="/login" className="text-primary ms-2">
                        Login
                      </Link>
                    </p>
                  </div>
                </form>

                {/* Social Signup */}
                <div className="signup__social mt-4">
                  <p className="text-center text-muted mb-3">Or sign up with</p>
                  <div className="d-grid gap-2">
                    <button type="button" className="btn btn-outline-primary">
                      Sign up with Facebook
                    </button>
                    <button type="button" className="btn btn-outline-danger">
                      Sign up with Google
                    </button>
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

export default SignUp;
