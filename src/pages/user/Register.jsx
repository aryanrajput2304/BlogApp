import axios from "axios";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const { name, email, password } = formData;

    if (!name || !email || !password) {
      alert("All fields are required!");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    const response = await axios.post("http://localhost:5000/users", formData);

    if (response.status === 201 || response.status === 200) {
      alert("Registration Successful");
      navigate("/login");
    } else {
      alert("Registration Failed");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center  bg-white">
      <form
        onSubmit={handleRegister}
        className="w-[90%] sm:w-[420px] shadow-[0_0_10px_rgb(20,100,250)] bg-white backdrop-blur-lg border border-white/20 text-white p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-black text-center mb-2">
          Create Account
        </h2>
        <p className="text-center text-black mb-6">
          Start your blogging journey
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full p-3 mb-4 text-black shadow-[0_0_10px_rgb(20,100,250)] placeholder-black b rounded-lg focus:outline-none focus:ring-2 focus:ring-bg-sky-500"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-4 text-black shadow-[0_0_10px_rgb(20,100,250)] placeholder-black rounded-lg focus:outline-none focus:ring-2 focus:ring-bg-sky-500"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Create password"
          className="w-full placeholder-black text-black p-3 mb-4 shadow-[0_0_10px_rgb(20,100,250)] rounded-lg focus:outline-none focus:ring-2 focus:ring-bg-sky-500"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <button
          type="submit"
          className="w-full bg-sky-600 text-white p-3 rounded-lg hover:scale-105 transition"
        >
          Register
        </button>

        <p className="mt-5 text-black text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-sky-600 font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
