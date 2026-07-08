import React, { useState } from "react";

function ShareModal({ users, onClose }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="comment-overlay">

      <div className="share-box">

        {/* HEADER */}
        <div className="d-flex justify-content-between p-2 border-bottom">
          <h6>Share To</h6>
          <i className="bi bi-x-lg" onClick={onClose}></i>
        </div>

        {/* SEARCH */}
        <input
          className="form-control m-2"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* USER LIST */}
        <div className="share-list">

          {filteredUsers.map(user => (
            <div
              key={user.id}
              className="d-flex justify-content-between align-items-center p-2 border-bottom"
            >

              <div className="d-flex align-items-center gap-2">
                <img
                  src={user.profile_pic}
                  className="rounded-circle"
                  width="40"
                  height="40"
                />
                <span>{user.username}</span>
              </div>

              <button
                className="btn btn-sm btn-primary"
                onClick={() => alert(`Sent to ${user.username}`)}
              >
                Send
              </button>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default ShareModal;