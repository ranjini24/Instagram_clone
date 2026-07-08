import React, { useEffect, useState } from "react";
import axios from "axios";
import CommentsModal from "./CommentsModal";
import ShareModal from "./ShareModal";
import { useNavigate } from "react-router-dom";
import { getUser } from "./auth";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [sharePost, setSharePost] = useState(null);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();
  const currentUser = getUser();

  useEffect(() => {
    axios.get("http://localhost:3001/posts")
      .then(res => {
        setPosts(res.data.map(p => ({ ...p, isLiked: false })));
      });

    axios.get("http://localhost:3001/suggestions")
      .then(res => setUsers(res.data));
  }, []);

  const toggleLike = (postId) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? {
              ...p,
              likes: p.isLiked ? p.likes - 1 : p.likes + 1,
              isLiked: !p.isLiked
            }
          : p
      )
    );
  };

  const updateComments = (postId, newComment) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? { ...p, comments: [...p.comments, newComment] }
          : p
      )
    );

    setSelectedPost(prev =>
      prev?.id === postId
        ? { ...prev, comments: [...prev.comments, newComment] }
        : prev
    );
  };

  return (
    <>
      <div className="d-flex flex-column align-items-center gap-4 w-100">

        {posts.map(post => (
          <div key={post.id} className="card border-0 w-75">

            
            <div className="d-flex justify-content-between p-2">
              <div className="d-flex align-items-center gap-2">

                <img src={post.user.profile_pic} className="rounded-circle dp" />

                <div>
                  <h6
                    className="fw-bold m-0"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/profile", { state: post.user })}
                  >
                    {post.user.username}
                  </h6>
                  <small className="text-muted">{post.location}</small>
                </div>

              </div>
            </div>

           
            <img src={post.image} className="feed-media rounded" />

           
            <div className="d-flex gap-3 fs-4 mt-2 px-2">

              <i
                className={post.isLiked ? "bi bi-heart-fill text-danger" : "bi bi-heart"}
                onClick={() => toggleLike(post.id)}
                style={{ cursor: "pointer" }}
              />

              <i
                className="bi bi-chat"
                onClick={() => setSelectedPost(post)}
                style={{ cursor: "pointer" }}
              />

              <i
                className="bi bi-send"
                onClick={() => setSharePost(post)}
                style={{ cursor: "pointer" }}
              />

            </div>

           
            <div className="p-2">
              <strong>{post.likes} likes</strong>
              <p><strong>{post.user.username}</strong> {post.caption}</p>
            </div>

          </div>
        ))}

      </div>

      
      {selectedPost && (
        <CommentsModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          updateComments={updateComments}
          currentUser={currentUser}
        />
      )}

      
      {sharePost && (
        <ShareModal
          users={users}
          onClose={() => setSharePost(null)}
        />
      )}
    </>
  );
}

export default Posts;