import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("finder");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // ✅ useNavigate hook

  const handleLogin = (e) => {
    e.preventDefault();

    // Normally you'd check credentials from backend
    if (email && password) {
      alert("Login successful!");

      if (role === "provider") {
        navigate("/provider-dashboard"); // ✅ go to provider dashboard
      } 
      
      else if (role === "finder") {
        navigate("/finder-dashboard"); // ✅ go to provider dashboard
      }
      
      
      else {
        navigate("/"); // or customer dashboard later
      }
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-200 via-white to-blue-200 px-4">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md animate-fadeIn">
        <h2 className="text-3xl font-extrabold text-center text-blue-700 drop-shadow-sm">
          Welcome Back
        </h2>
        <p className="text-center text-gray-600 mt-2">Login to your account</p>

        {/* Role selection */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setRole("provider")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              role === "provider"
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Login as Provider
          </button>
          <button
            onClick={() => setRole("finder")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              role === "finder"
                ? "bg-yellow-500 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Login as Finder
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="mt-6 flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-yellow-500 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        {/* Link to Signup */}
        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
