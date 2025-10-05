import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [role, setRole] = useState("finder");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Normally send signup data to backend
    alert("Signup successful! Redirecting to login page...");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-yellow-200 px-4">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-lg animate-fadeIn">
        <h2 className="text-3xl font-extrabold text-center text-yellow-600 drop-shadow-sm">
          Create Your Account
        </h2>
        <p className="text-center text-gray-600 mt-2">
          Join our trusted community today
        </p>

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
            Sign up as Provider
          </button>
          <button
            onClick={() => setRole("finder")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              role === "finder"
                ? "bg-yellow-500 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Sign up as Finder
          </button>
        </div>

        {/* Signup form */}
        <form onSubmit={handleSignup} className="mt-6 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <input
            type="text"
            placeholder="City"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            placeholder="Country"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          {/* Extra fields only for providers */}
          {role === "provider" && (
            <>
              <hr className="my-2 border-yellow-300" />
              <h3 className="text-lg font-semibold text-gray-700">Service Details</h3>

              <input
                type="text"
                placeholder="Service / Skill (e.g., Plumber, Tutor, Designer)"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />

              <input
                type="text"
                placeholder="Hourly or Daily Rate (e.g., $20/hour)"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />

              <input
                type="text"
                placeholder="Availability (e.g., Mon–Fri, 9am–5pm)"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <textarea
                placeholder="Short description or experience summary"
                rows="3"
                className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-500 to-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Link to login */}
        <p className="text-center text-gray-600 mt-6">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
