function Chat() {
  return (
    <div className="admin-chat-page">
      <section className="chat__section section--padding" style={{ minHeight: '80vh' }}>
        <div className="container-fluid">
          <h1 className="mb-4">Messages</h1>

          <div className="row h-75">
            {/* Conversations List */}
            <div className="col-lg-3 col-md-4 border-end">
              <div className="chat__conversations">
                <div className="search__box mb-3">
                  <input type="text" className="form-control" placeholder="Search conversations..." />
                </div>
                <ul className="list-group list-group-flush">
                  {[1, 2, 3, 4, 5].map((chat) => (
                    <li key={chat} className="list-group-item cursor-pointer p-3 border-bottom">
                      <div className="d-flex gap-2">
                        <img src="/assets/img/agent/agent1.jpg" alt="Avatar" className="rounded-circle" width="40" height="40" />
                        <div className="flex-grow-1">
                          <h6 className="mb-0">Client Name {chat}</h6>
                          <small className="text-muted">Last message preview...</small>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="col-lg-9 col-md-8 p-0 d-flex flex-column">
              <div className="chat__header p-3 border-bottom bg-light">
                <h5 className="mb-0">Client Name</h5>
                <small className="text-muted">Active now</small>
              </div>

              <div className="chat__messages flex-grow-1 p-3 overflow-auto">
                <div className="mb-3">
                  <div className="d-flex gap-2 mb-2">
                    <img src="/assets/img/agent/agent1.jpg" alt="Avatar" className="rounded-circle" width="32" height="32" />
                    <div className="msg bg-light p-3 rounded">
                      <p className="mb-0 small">Hi, I'm interested in the apartment listing.</p>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex gap-2 mb-2 justify-content-end">
                    <div className="msg bg-primary text-white p-3 rounded">
                      <p className="mb-0 small">Great! I can help you with that. When would you like to visit?</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="chat__input p-3 border-top">
                <form className="d-flex gap-2">
                  <input type="text" className="form-control" placeholder="Type your message..." />
                  <button type="submit" className="btn btn-primary">Send</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Chat;
