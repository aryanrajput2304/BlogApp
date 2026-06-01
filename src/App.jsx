import React from "react";
import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import Hero from "./pages/hero";
import Blog from "./pages/blog";
import Login from "./pages/user/Login";
import Profile from "./pages/user/Profile";
import Register from "./pages/user/Register";
import ProtectedRoute from "./ProtectedRoute";
import CreateBlog from "./pages/createblog";
import EditBlog from "./pages/user/Editblog";
import BlogDetails from "./pages/blogdetails";

export default function App() {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route
          path="/blogs"
          element={
            <ProtectedRoute>
              <Blog></Blog>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/edit/:id" element={<EditBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreateBlog />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
