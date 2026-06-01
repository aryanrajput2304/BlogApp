import { useNavigate } from "react-router-dom";
import { UserContext } from "./userContext";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserContextProvider({ children }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  });

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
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

    const response = await axios.get("http://localhost:5000/users");
    const users = await response.data;

    const foundUser = users.find(
      (u) => u.email === email.trim() && u.password === password.trim(),
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      navigate("/profile");
    } else {
      alert("User not found!");
    }
  };

  return (
    <UserContext.Provider
      value={{
        email,
        setEmail,
        password,
        setPassword,
        handleLogin,
        user,
        setUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
