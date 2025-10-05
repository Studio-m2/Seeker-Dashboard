// src/pages/provider/ProviderDashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ added
import { motion } from "framer-motion";
import {
  User,
  Briefcase,
  DollarSign,
  Star,
  Bell,
  Image as ImageIcon,
  Search,
  UserSearch,
  LogOut,
} from "lucide-react";

import Profile from "../provider/Profile";
import Portfolio from "../provider/Portfolio";
import Bookings from "../provider/Bookings";
import Earnings from "../provider/Earnings";
import Reviews from "../provider/Reviews";
import Notifications from "../provider/Notifications";
import ServiceSeekerDashboard from "../finder/SeekerService";
import SearchServicePage from "../finder/SearchServive";

export default function ProviderDashboard() {
  const [activePage, setActivePage] = useState("SeekerService");
  const navigate = useNavigate(); // ✅ navigation hook

  const handleLogout = () => {
    // You can also clear login/session here if needed
    navigate("/"); // ✅ redirect to Home.jsx
  };

  const renderPage = () => {
    switch (activePage) {
      case "profile":
        return <Profile />;
      case "portfolio":
        return <Portfolio />;
      case "bookings":
        return <Bookings />;
      case "earnings":
        return <Earnings />;
      case "reviews":
        return <Reviews />;
      case "notifications":
        return <Notifications />;
  case "SeekerService":
        return <ServiceSeekerDashboard />;

          case "SearchServive":
        return <SearchServicePage />;

      default:
        return <Profile />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-600 via-yellow-200 to-indigo-600">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-64 bg-gradient-to-br from-yellow-100 via-white to-blue-100 backdrop-blur-md shadow-xl p-6 flex flex-col justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-indigo-900 mb-8 text-center">
           Finder Dashboard
          </h2>
          <nav className="flex flex-col gap-3">
            {[
            

                 { id: "SeekerService", icon: < UserSearch size={18} />, label: "Seeker" },
              { id: "SearchServive", icon: <Search size={18} />, label: "SearchService" },
            ].map(({ id, icon, label }) => (
              <button
                key={id}
                onClick={() => setActivePage(id)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  activePage === id
                    ? "bg-gradient-to-br from-blue-600 via-yellow-200 to-indigo-600 text-black"
                    : "hover:bg-blue-100 text-gray-700"
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </nav>
        </div>

        {/* ✅ Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        key={activePage}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 p-8 overflow-y-auto"
      >
        {renderPage()}
      </motion.main>
    </div>
  );
}
