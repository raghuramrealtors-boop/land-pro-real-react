function Settings() {
  return (
    <div className="admin-settings-page">
      <section className="settings__section section--padding">
        <div className="container">
          <h1 className="mb-4">Settings</h1>

          <div className="row">
            <div className="col-lg-3">
              <div className="settings__menu list-group">
                <a href="#account" className="list-group-item list-group-item-action active" data-bs-toggle="list">
                  Account Settings
                </a>
                <a href="#notifications" className="list-group-item list-group-item-action" data-bs-toggle="list">
                  Notifications
                </a>
                <a href="#privacy" className="list-group-item list-group-item-action" data-bs-toggle="list">
                  Privacy & Security
                </a>
                <a href="#billing" className="list-group-item list-group-item-action" data-bs-toggle="list">
                  Billing
                </a>
              </div>
            </div>

            <div className="col-lg-9">
              {/* Account Settings */}
              <div className="settings__content card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Account Settings</h5>
                </div>
                <div className="card-body">
                  <form>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="emailVerified" checked readOnly />
                      <label className="form-check-label" htmlFor="emailVerified">
                        Email Verified
                      </label>
                    </div>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="twoFactor" />
                      <label className="form-check-label" htmlFor="twoFactor">
                        Enable Two-Factor Authentication
                      </label>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Default Currency</label>
                      <select className="form-select">
                        <option selected>USD - US Dollar</option>
                        <option>EUR - Euro</option>
                        <option>GBP - British Pound</option>
                      </select>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Save Settings
                    </button>
                  </form>
                </div>
              </div>

              {/* Notifications */}
              <div className="settings__content card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">Notification Preferences</h5>
                </div>
                <div className="card-body">
                  <form>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="emailNotifications" defaultChecked />
                      <label className="form-check-label" htmlFor="emailNotifications">
                        Email Notifications
                      </label>
                    </div>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="smsNotifications" />
                      <label className="form-check-label" htmlFor="smsNotifications">
                        SMS Notifications
                      </label>
                    </div>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="messageNotifications" defaultChecked />
                      <label className="form-check-label" htmlFor="messageNotifications">
                        Message Notifications
                      </label>
                    </div>
                    <div className="mb-3 form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="marketingEmails" />
                      <label className="form-check-label" htmlFor="marketingEmails">
                        Marketing Emails
                      </label>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Update Preferences
                    </button>
                  </form>
                </div>
              </div>

              {/* Privacy & Security */}
              <div className="settings__content card">
                <div className="card-header">
                  <h5 className="mb-0">Privacy & Security</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <h6>Profile Visibility</h6>
                    <form>
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="profileVisibility" id="public" defaultChecked />
                        <label className="form-check-label" htmlFor="public">
                          Public - Everyone can see my profile
                        </label>
                      </div>
                      <div className="form-check">
                        <input className="form-check-input" type="radio" name="profileVisibility" id="private" />
                        <label className="form-check-label" htmlFor="private">
                          Private - Only registered users can see my profile
                        </label>
                      </div>
                    </form>
                  </div>

                  <div className="mt-4 p-3 bg-danger bg-opacity-10 rounded">
                    <h6 className="text-danger mb-2">Danger Zone</h6>
                    <button className="btn btn-sm btn-outline-danger">Delete Account</button>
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

export default Settings;
