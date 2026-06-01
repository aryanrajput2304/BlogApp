import React, { useContext, useState } from "react";
import { UserContext } from "../ContextAPI/userContext";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, description, imageUrl } = formData;

    if (!title || !description || !imageUrl) {
      alert("Fill all fields");
      return;
    }

    await fetch("http://localhost:5000/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        imageUrl,
        userId: user.email,
        createdAt: new Date().toLocaleString(),
      }),
    });

    alert("Blog created successfully");
    navigate("/blogs");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-3xl bg-white shadow-[0_0_10px_rgb(20,100,250)] rounded-2xl p-8">
        <div className="flex flex-col gap-2 items-center justify-center">
          <h1 className="text-3xl font-bold text-center mb-2">
            Create New Blog ✍
          </h1>

          <p className="text-center text-gray-600 mb-6">
            Share your ideas with the world
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Blog Title */}
          <input
            name="title"
            type="text"
            placeholder="Write your blog title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-4 placeholder-black rounded-lg shadow-[0_0_10px_rgb(20,100,250)] focus:outline-none focus:ring-2 focus:ring-sky-500 text-lg"
          />

          {/* Image URL */}
          <input
            name="imageUrl"
            type="text"
            placeholder="Paste image URL here"
            value={formData.imageUrl}
            onChange={handleChange}
            className="w-full p-4 placeholder-black rounded-lg shadow-[0_0_10px_rgb(20,100,250)] focus:outline-none focus:ring-2 focus:ring-sky-500 text-lg"
          />

          {/* Preview Image */}
          {formData.imageUrl && (
            <img
              src={formData.imageUrl}
              alt="Preview"
              className="w-full h-[250px] object-cover rounded-xl"
            />
          )}

          {/* Description */}
          <textarea
            name="description"
            placeholder="Write your blog content here..."
            value={formData.description}
            onChange={handleChange}
            className="w-full p-4 placeholder-black text-lg rounded-lg shadow-[0_0_10px_rgb(20,100,250)] h-[300px] resize-none focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <button
            type="submit"
            className="w-full bg-sky-500 text-white p-3 rounded-lg hover:scale-105 transition hover:bg-sky-700"
          >
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
}
