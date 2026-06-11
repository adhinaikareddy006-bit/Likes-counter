import { useState } from "react";

function PostCard({ title }) {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  function handleDislike() {
    setLikes(likes - 1);
  }

  return (
    <div
      style={{
        border: "1px solid black",
        padding: "15px",
        margin: "10px",
        width: "250px",
      }}
    >
      <h2>{title}</h2>

      <p>Likes: {likes}</p>

      <button onClick={handleLike}>Like 👍</button>

      <button onClick={handleDislike}>
        Dislike 👎
      </button>
      <button onClick={() => setLikes(0)}>
     Reset
      </button>
    </div>
  );
}

export default PostCard;