import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../ContextAPI/userContext";

export default function Login() {
  const { setEmail, setPassword, handleLogin } = useContext(UserContext);

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center  bg-white  p-6">
      <form
        onSubmit={handleLogin}
        className="w-[90%] sm:w-[400px] shadow-[0_0_10px_rgb(20,100,250)] bg-white backdrop-blur-lg rounded-2xl shadow-2xl p-8"
      >
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back </h2>
        <p className="text-center text-gray-600 mb-6">
          Login to continue blogging
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 mb-4 shadow-[0_0_10px_rgb(20,100,250)] rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 placeholder-black"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 shadow-[0_0_10px_rgb(20,100,250)]  rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 placeholder-black"
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button
          type="submit"
          className="w-full mt-5  bg-sky-600 text-white p-3 rounded-lg hover:scale-105 transition"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="mt-5 text-center text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-sky-500 font-semibold">
            Create Account
          </Link>
        </p>
      </form>
    </div>
  );
}
