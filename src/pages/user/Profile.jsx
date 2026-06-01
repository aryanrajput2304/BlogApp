import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../ContextAPI/userContext";
import { Link, useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { FaArrowAltCircleRight, FaEdit } from "react-icons/fa";
import axios from "axios";

export default function Profile() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [myBlogs, setMyBlogs] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchBlogs();
  }, [user]);

  const fetchBlogs = async () => {
    const res = await axios.get("http://localhost:5000/blogs");
    const filtered = res.data.filter((blog) => blog.userId === user.email);
    setMyBlogs(filtered);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/blogs/${id}`, {
      method: "DELETE",
    });

    fetchBlogs();
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* SIDEBAR */}
      <div className="w-full md:w-[280px] bg-white shadow-[0_0_8px_rgb(20,100,250)] p-6">
        <h2 className="text-3xl font-bold mb-6">My Profile</h2>

        <p className="text-lg mb-2">
          <b>Name:</b> {user.name}
        </p>

        <p className="text-lg mb-2">
          <b>Email:</b> {user.email}
        </p>

        <p className="text-lg mb-4">
          <b>Total Blogs:</b> {myBlogs.length}
        </p>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/create")}
            className="w-full bg-sky-600 text-white p-2 rounded hover:bg-sky-700 transition"
          >
            Create Blog
          </button>

          <button
            onClick={() => {
              setUser(undefined);
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-10">
        <h2 className="text-3xl font-bold mb-6 text-black">My Blogs</h2>

        {myBlogs.length === 0 ? (
          <p className="text-gray-500">No blogs created yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl overflow-hidden shadow-[0_0_10px_rgb(20,100,250)] hover:-translate-y-2 transition"
              >
                {/* IMAGE (IMPORTANT FIX) */}
                {blog.imageUrl && (
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    className="w-full h-[180px] object-cover"
                  />
                )}

                <div className="p-5">
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {blog.title}
                  </h3>

                  <p className="text-gray-600 text-sm line-clamp-3">
                    {blog.description.slice(0, 100)}...
                  </p>

                  {/* ACTIONS */}
                  <div className="flex justify-between items-center mt-5">
                    <Link
                      to={`/blog/${blog.id}`}
                      className="flex items-center gap-1 text-sky-500 hover:underline"
                    >
                      Read
                      <FaArrowAltCircleRight />
                    </Link>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => navigate(`/edit/${blog.id}`)}
                        className="text-green-600 hover:scale-110 transition"
                      >
                        <FaEdit className="text-xl" />
                      </button>

                      <button
                        onClick={() => handleDelete(blog.id)}
                        className="text-red-500 hover:scale-110 transition"
                      >
                        <MdDelete className="text-xl" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
