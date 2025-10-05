import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, MessageSquare } from "lucide-react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);

  // ✅ Load reviews from localStorage
  useEffect(() => {
    const storedReviews = JSON.parse(localStorage.getItem("providerReviews")) || [
      { id: 1, client: "Emma", rating: 5, comment: "Excellent service!" },
      { id: 2, client: "Liam", rating: 4, comment: "Very professional and friendly." },
    ];
    setReviews(storedReviews);
  }, []);

  // ✅ Save reviews whenever they update
  useEffect(() => {
    localStorage.setItem("providerReviews", JSON.stringify(reviews));
  }, [reviews]);

  return (
    <motion.div
      className="p-8 bg-gradient-to-br from-blue-50 via-white to-yellow-50 rounded-2xl shadow-2xl border border-blue-100 max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold text-indigo-900 mb-8 text-center flex items-center justify-center gap-2">
        <MessageSquare size={28} className="text-indigo-900" /> Reviews & Ratings
      </h2>

      {reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((r) => (
            <motion.div
              key={r.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-md border border-blue-100"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800 text-lg">{r.client}</h3>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={`${
                        i < r.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                      fill={i < r.rating ? "gold" : "none"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 italic">“{r.comment}”</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg">
          No reviews yet. You'll see them here once clients leave feedback.
        </p>
      )}
    </motion.div>
  );
}
