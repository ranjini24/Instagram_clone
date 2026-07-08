import { useEffect, useState } from "react";
import axios from "axios";

function Search() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3001/posts")
      .then((res) => {
        const uniqueUsers = [];

        res.data.forEach((post) => {
          if (
            !uniqueUsers.find(
              (u) => u.username === post.user.username
            )
          ) {
            uniqueUsers.push(post.user);
          }
        });

        setUsers(uniqueUsers);
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="search-page">

      <h3 className="fw-bold mb-4">Search</h3>

      <input
        type="text"
        className="form-control search-input"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="search-results">

        {filteredUsers.map((user) => (
          <div className="search-user" key={user.id}>

            <img
              src={user.profile_pic}
              className="search-dp"
              alt=""
            />

            <div>
              <h6 className="m-0">{user.username}</h6>
            </div>

          </div>
        ))}

        {filteredUsers.length === 0 && (
          <p className="text-center mt-4 text-muted">
            No users found
          </p>
        )}

      </div>

    </div>
  );
}

export default Search;