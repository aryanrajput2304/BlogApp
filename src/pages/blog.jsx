import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await axios.get("http://localhost:5000/blogs");
      setBlogs(res.data);
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-black">
        All Blogs
      </h1>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-2xl overflow-hidden shadow-[0_0_10px_rgb(20,100,250)] hover:-translate-y-2 transition duration-300"
          >
            {/* Blog Image */}
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-[220px] object-cover"
            />

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-black mb-3">
                {blog.title}
              </h2>

              <p className="text-gray-700 mb-4">
                {blog.description.slice(0, 120)}...
              </p>

              <Link
                to={`/blog/${blog.id}`}
                className="inline-block px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-700 transition"
              >
                Read More
              </Link>

              {/* Footer */}
              <div className="mt-6 border-t pt-4">
                <p className="text-gray-500 break-all">Author: {blog.userId}</p>

                <p className="text-sm text-gray-500 mt-2">
                  {new Date(blog.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
