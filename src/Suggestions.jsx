import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Suggestions() {
  const [profile, setProfile] = useState(null)
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    axios.get("http://127.0.0.1:3001/profile")
      .then(res => setProfile(res.data))

    axios.get("http://127.0.0.1:3001/suggestions")
      .then(res => setSuggestions(res.data))
  }, [])

  return (
    <div className="p-4 w-100">

      {profile && (
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="d-flex align-items-center gap-2">
            <img src={profile.profile_pic} className="dp" />
            <h6 className="m-0 fw-bold">{profile.username}</h6>
          </div>
          <span className="text-primary fw-bold small">Switch</span>
        </div>
      )}

      <div className="d-flex justify-content-between mb-2">
        <span className="text-muted fw-bold small">Suggested for you</span>
        <span className="fw-bold small">See All</span>
      </div>

      {suggestions.map(u => (
        <div key={u.id} className="d-flex align-items-center justify-content-between my-2">
          <div className="d-flex align-items-center gap-2">
            <img src={u.profile_pic} className="dp" />
            <span className="small fw-bold">{u.username}</span>
          </div>
          <span className="text-primary small fw-bold">Follow</span>
        </div>
      ))}

    </div>
  )
}

export default Suggestions