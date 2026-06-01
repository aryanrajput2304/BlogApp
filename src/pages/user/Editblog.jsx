import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    const fetchBlog = async () => {
      const res = await fetch(`http://localhost:5000/blogs/${id}`);
      const data = await res.json();
      setFormData(data);
    };

    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/blogs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6">
      <form
        onSubmit={handleUpdate}
        className="w-full max-w-3xl shadow-[0_0_10px_rgb(20,100,250)] bg-white backdrop-blur-lg rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-2">Edit Blog 📝</h2>
        <p className="text-center text-gray-600 mb-6">
          Update your blog content
        </p>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Edit title"
          className="w-full p-4 mb-4 shadow-[0_0_10px_rgb(20,100,250)] border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-lg"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Edit description"
          className="w-full p-4 mb-4 border shadow-[0_0_10px_rgb(20,100,250)] rounded-lg h-[300px] resize-none focus:outline-none focus:ring-2 focus:ring-sky-500"
        />

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-sky-500 text-white p-3 rounded-lg hover:scale-105 transition hover:bg-sky-600"
          >
            Update Blog
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-300 p-3 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
