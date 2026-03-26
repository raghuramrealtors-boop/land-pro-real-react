import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-page">
      <section className="login__section section--padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="login__form--wrapper p-5 border rounded shadow-sm">
                <h2 className="text-center mb-4">Login to Your Account</h2>

                <form className="login__form">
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
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  <div className="mb-3 form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="remember"
                    />
                    <label className="form-check-label" htmlFor="remember">
                      Remember me
                    </label>
                    <a href="#" className="float-end small">
                      Forgot password?
                    </a>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 mb-3">
                    Login
                  </button>

                  <div className="text-center">
                    <p className="text-muted">
                      Don't have an account?
                      <Link to="/sign-up" className="text-primary ms-2">
                        Sign Up
                      </Link>
                    </p>
                  </div>
                </form>

                {/* Social Login */}
                <div className="login__social mt-4">
                  <p className="text-center text-muted mb-3">Or login with</p>
                  <div className="d-grid gap-2">
                    <button type="button" className="btn btn-outline-primary">
                      Login with Facebook
                    </button>
                    <button type="button" className="btn btn-outline-danger">
                      Login with Google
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

export default Login;
