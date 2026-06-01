import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await axios.get("http://localhost:5000/blogs");
      setBlogs(res.data);
    };
    fetchBlogs();
  }, []);

  return (
    <div className="w-full">
      {/* HERO IMAGE SECTION */}
      <div className="relative w-full h-[900px]">
        <img
          src="/blogs.jpg"
          alt="hero"
          className="w-full h-full object-cover"
        />
      </div>

      {/* BLOG SECTION */}
      <div className="p-8">
        <h1 className="text-4xl font-bold text-center text-black mb-8">
          Latest Blogs
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(0, 6).map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-xl shadow-[0_0_10px_rgb(20,100,250)] overflow-hidden hover:-translate-y-2 transition"
            >
              {/* Image */}
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-[200px] object-cover"
              />

              {/* Content */}
              <div className="p-5">
                <h2 className="text-xl font-semibold text-black mb-2">
                  {blog.title}
                </h2>

                <p className="text-gray-600 line-clamp-3">{blog.description}</p>

                <Link to={`/blog/${blog.id}`}>
                  <button className="mt-4 text-sky-500 hover:underline">
                    Read More →
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="w-full flex justify-center mt-10">
          <Link
            to="/blogs"
            className="bg-sky-500 text-white px-6 py-3 rounded-lg hover:bg-sky-600 hover:scale-105 transition"
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </div>
  );
}
