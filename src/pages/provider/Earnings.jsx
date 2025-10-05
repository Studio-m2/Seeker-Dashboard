import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Clock, CheckCircle } from "lucide-react";

export default function Earnings() {
  const [earnings, setEarnings] = useState({
    total: 0,
    pending: 0,
    completed: 0,
  });

  // ✅ Calculate earnings from completed bookings
  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Assume each booking gives $100
    const completedCount = storedBookings.filter(
      (b) => b.status === "Completed"
    ).length;
    const pendingCount = storedBookings.filter(
      (b) => b.status === "Pending"
    ).length;

    const newEarnings = {
      total: completedCount * 100 + pendingCount * 100,
      pending: pendingCount * 100,
      completed: completedCount * 100,
    };

    setEarnings(newEarnings);
    localStorage.setItem("earnings", JSON.stringify(newEarnings));
  }, []);

  return (
    <motion.div
      className="p-10 bg-gradient-to-br from-blue-50 via-white to-yellow-50 rounded-2xl shadow-2xl border border-blue-100 max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-indigo-900 mb-8 text-center">
      Your Earnings Overview
      </h2>

      {/* Cards Section */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Total Income */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border border-blue-100 flex flex-col items-center"
        >
          <DollarSign size={36} className="text-indigo-900 mb-3" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Total Income
          </h3>
          <p className="text-3xl font-bold text-indigo-900">${earnings.total}</p>
        </motion.div>

        {/* Pending Payments */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border border-yellow-100 flex flex-col items-center"
        >
          <Clock size={36} className="text-yellow-600 mb-3" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Pending Payments
          </h3>
          <p className="text-3xl font-bold text-yellow-600">
            ${earnings.pending}
          </p>
        </motion.div>

        {/* Completed Payments */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg border border-green-100 flex flex-col items-center"
        >
          <CheckCircle size={36} className="text-green-600 mb-3" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Completed Payments
          </h3>
          <p className="text-3xl font-bold text-green-600">
            ${earnings.completed}
          </p>
        </motion.div>
      </div>

      {/* Earnings Details */}
      <div className="mt-10 text-center">
        <p className="text-gray-600 text-lg">
           Based on your recent completed bookings, your income automatically
          updates here.
        </p>
      </div>
    </motion.div>
  );
}
