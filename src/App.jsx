// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ProviderDashboard from "./pages/provider/ProviderDashboard.jsx";
import FinderDashboard from "./pages/finder/FinderDashboard.jsx";

function Navbar() {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <nav className="bg-black shadow p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Website Name */}
        <Link to="/" className="text-2xl font-bold text-white">
          SkillShare
        </Link>

        {/* ✅ Only show these links on Home page */}
        {isHome ? (
          <div className="flex gap-4">
            <Link to="/services" className="text-white hover:text-indigo-400">
              Services
            </Link>
            <Link to="/signup" className="text-white hover:text-indigo-400">
              Sign up
            </Link>
            <Link to="/login" className="text-white hover:text-indigo-400">
              Login
            </Link>
          </div>
        ) : (
          <div className="flex gap-4">
            <Link to="/" className="text-white hover:text-indigo-400">
              Home
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/provider-dashboard" element={<ProviderDashboard />} />
            <Route path="/finder-dashboard" element={<FinderDashboard />} />
        {/* <Route path="/services" element={<Services />} /> */}
      </Routes>
    </Router>
  );
}
