import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const userData = location.state;

  const [profile, setProfile] = useState({
    username: "",
    profile_pic: "",
  });

  useEffect(() => {
    if (userData) {
      setProfile(userData);
    } else {
      axios
        .get("http://localhost:3001/profile")
        .then((res) => setProfile(res.data))
        .catch((err) => console.log(err));
    }
  }, [userData]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = () => {
    axios
      .put("http://localhost:3001/profile", profile)
      .then(() => alert("Profile updated"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="p-5">

      <div className="d-flex align-items-center gap-4 mb-4">

        <img
          src={profile.profile_pic}
          className="rounded-circle profile-img-big"
        />

        <h2 className="fw-light">{profile.username}</h2>

      </div>

      <div className="card p-4 bg-light border-0">

        <input
          className="form-control mb-2"
          name="username"
          value={profile.username}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="profile_pic"
          value={profile.profile_pic}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary btn-sm"
          onClick={handleUpdate}
        >
          Save Changes
        </button>

      </div>
    </div>
  );
}

export default Profile;