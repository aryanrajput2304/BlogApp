import React, { useContext, useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../ContextAPI/userContext";
import { MdLogout } from "react-icons/md";

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [myBlogs, setMyBlogs] = useState([]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav
      className="w-full relative z-10 shadow-[0_0_10px_rgb(20,100,250)] px-8 py-5 flex items-center justify-between 
    bg-white/70"
    >
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-black">
        Blog App
      </h1>

      <ul className="hidden md:flex gap-8  font-medium mx-auto">
        <li>
          <Link to="/" className="text-black hover:text-sky-500 transition">
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/blogs"
            className="text-black hover:text-sky-500 transition"
          >
            Blogs
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-5">
        {user ? (
          <Link onClick={handleLogout} to="/login">
            <MdLogout className="text-black text-2xl hover:text-sky-500" />
          </Link>
        ) : (
          <Link
            to="/login"
            className="bg-sky-500 text-white px-5 py-2 rounded-lg text-sm font-medium hover:scale-105 transition"
          >
            Login
          </Link>
        )}
        {user && (
          <Link to="/profile">
            <FaUserCircle className="text-3xl text-bg-gradient-to-r from-slate-800 to-slate-900 hover:text-black transition" />
          </Link>
        )}
      </div>
    </nav>
  );
}
