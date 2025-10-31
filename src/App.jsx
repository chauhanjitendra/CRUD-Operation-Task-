import React, { useState, useEffect } from "react";
import axios from "axios";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [mode, setMode] = useState("create"); // "create", "edit", "view"

  // Fetch only 10 posts from API
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  // Create or Update
  const handleSave = async (data) => {
    if (mode === "edit" && selectedPost) {
      await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${selectedPost.id}`,
        data
      );
      const updated = posts.map((p) =>
        p.id === selectedPost.id ? { ...p, ...data } : p
      );
      setPosts(updated);
      alert("Post updated!");
    } else {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        data
      );
      const newPost = { ...res.data, id: posts.length + 1 };
      setPosts([newPost, ...posts]);
      alert("New post added!");
    }
    setMode("create");
    setSelectedPost(null);
  };

  //  Delete
  const handleDelete = async (id) => {
    await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
    setPosts(posts.filter((p) => p.id !== id));
    alert("Post deleted!");
  };

  //  View
  const handleView = (post) => {
    setSelectedPost(post);
    setMode("view");
  };

  // Edit
  const handleEdit = (post) => {
    setSelectedPost(post);
    setMode("edit");
  };

  // Back to Create mode
  const handleReset = () => {
    setSelectedPost(null);
    setMode("create");
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <PostForm
        mode={mode}
        postData={selectedPost}
        onSave={handleSave}
        onReset={handleReset}
      />
      <PostList
        posts={posts}
        onViewPost={handleView}
        onEditPost={handleEdit}
        onDeletePost={handleDelete}
      />
    </div>
  );
}

export default App;
