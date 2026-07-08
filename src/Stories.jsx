import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Stories() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get("http://127.0.0.1:3001/posts")
      .then(res => {
        const map = {}
        res.data.forEach(p => map[p.user.id] = p.user)
        setUsers(Object.values(map))
      })
      .catch(err => console.log(err))
  }, [])

  return (
    <div className="stories-wrapper">
      {users.map(u => (
        <div key={u.id} className="story-item">
          <div className="gradient-border">
            <img src={u.profile_pic} className="story-dp" />
          </div>
          <div className="story-username">{u.username}</div>
        </div>
      ))}
    </div>
  )
}

export default Stories