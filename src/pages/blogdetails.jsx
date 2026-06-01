import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/blogs/${id}`);
        setBlog(res.data);
      } catch (error) {
        console.log("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading blog...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Blog not found</h2>
        <button
          onClick={() => navigate(-1)}
          className="bg-sky-500 text-white px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-6 md:p-10 flex justify-center">
      <div className="max-w-4xl w-full bg-white shadow-[0_0_10px_rgb(20,100,250)] rounded-2xl overflow-hidden">
        {/* BLOG IMAGE */}
        {blog.imageUrl && (
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-[300px] object-cover"
          />
        )}

        <div className="p-6 md:p-10">
          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="mb-6 bg-black text-white px-4 py-2 rounded-lg hover:scale-105 transition"
          >
            ← Back
          </button>

          {/* TITLE */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            {blog.title}
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-700 leading-8 text-lg whitespace-pre-line">
            {blog.description}
          </p>

          {/* FOOTER */}
          <div className="mt-8 border-t pt-4">
            <p className="text-gray-500">
              Author: <span className="font-medium">{blog.userId}</span>
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {new Date(blog.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
