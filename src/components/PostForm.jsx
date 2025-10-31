import React, { useState, useEffect } from "react";

const PostForm = ({ mode, postData, onSave, onReset }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (postData) {
      setTitle(postData.title);
      setBody(postData.body);
    } else {
      setTitle("");
      setBody("");
    }
  }, [postData]);

  const isViewMode = mode === "view";

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation — stop empty posts
    if (!title.trim() || !body.trim()) {
      alert("❌ Please fill in both Title and Description before submitting!");
      return;
    }

    if (!isViewMode) {
      onSave({ title: title.trim(), body: body.trim(), userId: 1 });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-gray-100 rounded-lg shadow-md mb-6"
    >
      <h2 className="text-xl font-bold mb-3">
        {mode === "create"
          ? "➕ Add Post"
          : mode === "edit"
          ? "✏️ Edit Post"
          : "👁️ View Post"}
      </h2>

      <input
        type="text"
        className={`border p-2 w-full outline-none mb-3 rounded ${
          isViewMode ? "bg-gray-200 cursor-not-allowed" : ""
        }`}
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        readOnly={isViewMode}
      />

      <textarea
        className={`border p-2 w-full outline-none h-[150px] mb-3 rounded ${
          isViewMode ? "bg-gray-200 cursor-not-allowed" : ""
        }`}
        placeholder="Enter description"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        readOnly={isViewMode}
      />

      <div className="flex gap-2">
        {!isViewMode && (
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            {mode === "edit" ? "Update" : "Create"}
          </button>
        )}

        {isViewMode && (
          <button
            type="button"
            onClick={onReset}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
          >
            Back
          </button>
        )}
      </div>
    </form>
  );
};

export default PostForm;
