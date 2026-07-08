import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img
          src="/src/assets/instagram-text.png"
          alt="Instagram"
          className="logo-text"
          onClick={() => navigate("/")}
        />
      </div>

      <div className="sidebar-content">
        <div className="sidebar-menu">
          <div
            className="sidebar-item active"
            onClick={() => navigate("/")}
          >
            <i className="bi bi-house-door-fill"></i>
            <span>Home</span>
          </div>

          <div
  className="sidebar-item"
  onClick={() => navigate("/search")}
>
  <i className="bi bi-search"></i>
  <span>Search</span>
</div>

          <div className="sidebar-item">
            <i className="bi bi-compass"></i>
            <span>Explore</span>
          </div>

          <div className="sidebar-item">
            <i className="bi bi-play-btn"></i>
            <span>Reels</span>
          </div>

          <div className="sidebar-item">
            <i className="bi bi-chat"></i>
            <span>Messages</span>
          </div>

          <div className="sidebar-item">
            <i className="bi bi-heart"></i>
            <span>Notifications</span>
          </div>

          <div className="sidebar-item">
            <i className="bi bi-plus-square"></i>
            <span>Create</span>
          </div>

          <div
            className="sidebar-item"
            onClick={() => navigate("/profile")}
          >
            <i className="bi bi-person-circle"></i>
            <span>Profile</span>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-item">
            <i className="bi bi-threads"></i>
            <span>Threads</span>
          </div>

          <div className="sidebar-item">
            <i className="bi bi-list"></i>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;