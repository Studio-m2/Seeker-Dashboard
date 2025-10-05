import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  // ✅ Load bookings from localStorage (so they persist)
  useEffect(() => {
    const stored = localStorage.getItem("bookings");
    if (stored) {
      setBookings(JSON.parse(stored));
    } else {
      // Demo data if nothing stored yet
      setBookings([
        { id: 1, client: "Sarah", service: "Plumbing", status: "Pending" },
        { id: 2, client: "Michael", service: "Repair", status: "Accepted" },
        { id: 3, client: "Anna", service: "Installation", status: "Completed" },
      ]);
    }
  }, []);

  // ✅ Update status manually for now (you can later connect backend updates)
  const updateStatus = (id, newStatus) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b
    );
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  const statusColors = {
    Pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Accepted: "bg-blue-100 text-blue-700 border-blue-300",
    Completed: "bg-green-100 text-green-700 border-green-300",
  };

  return (
    <motion.div
      className="p-8 bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-2xl shadow-xl min-h-[80vh]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-bold text-indigo-900 mb-6 text-center">
        Manage Your Bookings
      </h2>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full bg-white rounded-lg">
          <thead className="bg-blue-100 text-indigo-900 text-sm uppercase">
            <tr>
              <th className="py-3 px-4 text-left">Client</th>
              <th className="py-3 px-4 text-left">Service</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr
                key={b.id}
                className="hover:bg-blue-50 border-b border-gray-200 transition"
              >
                <td className="py-3 px-4">{b.client}</td>
                <td className="py-3 px-4">{b.service}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${statusColors[b.status]}`}
                  >
                    {b.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  {b.status === "Pending" && (
                    <button
                      onClick={() => updateStatus(b.id, "Accepted")}
                      className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700 transition"
                    >
                      Accept
                    </button>
                  )}
                  {b.status === "Accepted" && (
                    <button
                      onClick={() => updateStatus(b.id, "Completed")}
                      className="bg-green-600 text-white px-4 py-1 rounded-md text-sm hover:bg-green-700 transition"
                    >
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No bookings message */}
      {bookings.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No bookings yet. Once a service seeker books you, it’ll appear here.
        </p>
      )}
    </motion.div>
  );
}
