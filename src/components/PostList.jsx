import React from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa"; // 👈 import icons

const PostList = ({ posts, onViewPost, onEditPost, onDeletePost }) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">📜 API Posts</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
          >
            {/* Post Content */}
            <div>
              <h2 className="text-lg font-semibold mb-2 text-gray-900 text-center">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm mb-6 text-justify">
                {post.body.substring(0, 100)}...
              </p>
            </div>

            {/* Centered Icons */}
            <div className="flex justify-between items-center gap-6 mt-auto pt-4">
              <button
                title="View Post"
                onClick={() => onViewPost(post)}
                className="text-blue-600 hover:text-blue-800 text-xl transition-transform transform hover:scale-110"
              >
                <div className="flex justify-center items-center gap-2">
                  <FaEye />
                  Read
                </div>
              </button>

              <button
                title="Edit Post"
                onClick={() => onEditPost(post)}
                className="text-green-600 hover:text-green-800 text-xl transition-transform transform hover:scale-110"
              >
                <div className="flex justify-center items-center gap-2">
                  <FaEdit />
                  Edit
                </div>
              </button>

              <button
                title="Delete Post"
                onClick={() => onDeletePost(post.id)}
                className="text-red-600 hover:text-red-800 text-xl transition-transform transform hover:scale-110"
              >
                <div className="flex justify-center items-center gap-2">
                  <FaTrash />
                  Delete
                </div>
              </button>
            </div>
          </div>
        ))}

        {/* If no posts */}
        {posts.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No posts available.
          </p>
        )}
      </div>
    </div>
  );
};

export default PostList;
