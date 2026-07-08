import React, { useState } from "react";
import axios from "axios";

function CommentsModal({ post, onClose, updateComments, currentUser }) {
  const [commentText, setCommentText] = useState("");

  const addComment = async () => {
    if (!commentText.trim()) return;

    const newComment = {
      user: currentUser,
      comment: commentText,
      timestamp: new Date().toISOString()
    };

    await axios.patch(`http://localhost:3001/posts/${post.id}`, {
      comments: [...post.comments, newComment]
    });

    updateComments(post.id, newComment);
    setCommentText("");
  };

  const deleteComment = async (index) => {
    const updated = post.comments.filter((_, i) => i !== index);

    await axios.patch(`http://localhost:3001/posts/${post.id}`, {
      comments: updated
    });

    updateComments(post.id, { deleteIndex: index });
  };

  return (
    <div className="comment-overlay">

      <div className="comment-box">

        <div className="comment-left">
          <img src={post.image} />
        </div>

        <div className="comment-right">

          <div className="d-flex justify-content-between p-2 border-bottom">
            <h6>{post.user.username}</h6>
            <i className="bi bi-x-lg" onClick={onClose}></i>
          </div>

          <div className="comment-list">

            {post.comments?.map((c, i) => (
              <div key={i} className="d-flex justify-content-between p-1">

                <div>
                  <strong>{c.user}</strong> {c.comment}
                </div>

                {c.user === currentUser && (
                  <i
                    className="bi bi-trash text-danger"
                    onClick={() => deleteComment(i)}
                    style={{ cursor: "pointer" }}
                  />
                )}

              </div>
            ))}

          </div>

          <div className="comment-input">

            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add comment..."
            />

            <button onClick={addComment}>Post</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CommentsModal;