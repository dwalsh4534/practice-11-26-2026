import { useState, useEffect } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getPosts() {
      try {
        setIsLoading(true);

        const res = await fetch("http://localhost:8080/api/posts");

        if (!res.ok) {
          throw new Error("Failed to retrieve posts");
        }

        const data = await res.json();

        setPosts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    getPosts();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    try {
      const response = await fetch("http://localhost:8080/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          post: text,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      const data = await response.json();

      setPosts((prevPosts) => [...prevPosts, data]);

      setText("");
    } catch (error) {
      console.error("Error creating post:", error);
    }
  }

  return (
    <div className="container">
      <h1>Recent Posts:</h1>

      {isLoading && <p>Loading posts...</p>}

      {error && <p>{error}</p>}

      {!isLoading && !error && posts.length === 0 && <p>No posts available.</p>}

      {posts.map((post) => (
        <div key={post.id}>
          <p>{post.post}</p>
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <label>Enter your post:</label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          placeholder="Enter description..."
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
