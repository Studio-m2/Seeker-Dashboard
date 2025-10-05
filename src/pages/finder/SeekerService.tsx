import React, { useState } from "react";

export default function ServiceSeekerDashboard() {
  /* ------------------- STATES ------------------- */
  const [filters, setFilters] = useState({
    skill: "",
    price: "",
    rating: "",
    availability: "",
  });

  const [jobRequest, setJobRequest] = useState({
    time: "",
    date: "",
    budget: "",
    details: "",
  });

  const [messages, setMessages] = useState([
    { from: "Provider", text: "Hi! How can I help you?" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const [bookings] = useState([
    { id: 1, service: "Plumbing", status: "In Progress" },
    { id: 2, service: "House Cleaning", status: "Completed" },
  ]);

  const [reviews, setReviews] = useState([
    { service: "House Cleaning", rating: 5, comment: "Great work!" },
  ]);

  const [history] = useState([
    { id: 1, service: "Electrician", date: "2025-09-01", price: "$70" },
    { id: 2, service: "Gardening", date: "2025-09-12", price: "$50" },
  ]);

  /* ------------------- HANDLERS ------------------- */
  const handleFilter = (e: { target: { name: any; value: any; }; }) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleJobChange = (e: { target: { name: any; value: any; }; }) =>
    setJobRequest({ ...jobRequest, [e.target.name]: e.target.value });

  const postJob = () => {
    alert("Job posted:\n" + JSON.stringify(jobRequest, null, 2));
    
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { from: "You", text: newMessage }]);
      setNewMessage("");
    }
  };

  const addReview = () =>
    setReviews([
      ...reviews,
      { service: "New Service", rating: 4, comment: "Good service" },
    ]);

  /* ------------------- RENDER ------------------- */
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Service Seeker
      </h1>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">

        {/* 1. Search Services */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-blue-700 mb-4">
            🔍 Search Services
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="skill"
              placeholder="Skill"
              value={filters.skill}
              onChange={handleFilter}
              className="border rounded p-2"
            />
            <input
              name="price"
              placeholder="Max Price"
              value={filters.price}
              onChange={handleFilter}
              className="border rounded p-2"
            />
            <input
              name="rating"
              placeholder="Min Rating"
              value={filters.rating}
              onChange={handleFilter}
              className="border rounded p-2"
            />
            <input
              name="availability"
              placeholder="Availability"
              value={filters.availability}
              onChange={handleFilter}
              className="border rounded p-2"
            />
          </div>
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Search
          </button>
        </div>

        {/* 2. Post a Job Request */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-green-700 mb-4">
            📌 Post Job Request
          </h2>
          <input
            name="time"
            placeholder="Time"
            value={jobRequest.time}
            onChange={handleJobChange}
            className="border rounded p-2 w-full mb-2"
          />
          <input
            type="date"
            name="date"
            value={jobRequest.date}
            onChange={handleJobChange}
            className="border rounded p-2 w-full mb-2"
          />
          <input
            name="budget"
            placeholder="Budget"
            value={jobRequest.budget}
            onChange={handleJobChange}
            className="border rounded p-2 w-full mb-2"
          />
          <textarea
            name="details"
            placeholder="Details"
            value={jobRequest.details}
            onChange={handleJobChange}
            className="border rounded p-2 w-full mb-2"
          />
          <button
            onClick={postJob}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Post Request
          </button>
        </div>

        {/* 3. Messaging / Chat */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-purple-700 mb-4">
            💬 Messaging / Chat
          </h2>
          <div className="border rounded h-40 overflow-y-auto mb-4 p-2">
            {messages.map((m, i) => (
              <p
                key={i}
                className={m.from === "You" ? "text-right" : "text-left"}
              >
                <span className="font-bold">{m.from}:</span> {m.text}
              </p>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="flex-grow border rounded p-2"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type message…"
            />
            <button
              onClick={sendMessage}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Send
            </button>
          </div>
        </div>

        {/* 4. Track Booking Status */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-yellow-700 mb-4">
            📊 Booking Status
          </h2>
          <ul>
            {bookings.map((b) => (
              <li key={b.id} className="border-b py-2">
                <span className="font-medium">{b.service}:</span> {b.status}
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Reviews & Ratings */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-pink-700 mb-4">
            ⭐ Reviews & Ratings
          </h2>
          {reviews.map((r, i) => (
            <div key={i} className="border-b py-2">
              <p className="font-medium">{r.service}</p>
              <p>Rating: {r.rating} ⭐</p>
              <p className="text-gray-600">{r.comment}</p>
            </div>
          ))}
          <button
            onClick={addReview}
            className="mt-3 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
          >
            Add Review
          </button>
        </div>

        {/* 6. Job History */}
        <div className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            📜 Job History
          </h2>
          <table className="w-full text-left border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Service</th>
                <th className="p-2">Date</th>
                <th className="p-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id} className="border-t">
                  <td className="p-2">{h.service}</td>
                  <td className="p-2">{h.date}</td>
                  <td className="p-2">{h.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
