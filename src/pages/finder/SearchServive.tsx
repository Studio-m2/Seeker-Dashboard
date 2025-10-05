import React, { useState } from "react";

const SearchServicePage = () => {
  // Dummy data for service providers
  const allProviders = [
    {
      id: 1,
      name: "Alice Johnson",
      skill: "Plumber",
      price: 50,
      rating: 4.5,
      location: "New York",
      image: "https://randomuser.me/api/portraits/men/47.jpg",
    },
    {
      id: 2,
      name: "Bob Williams",
      skill: "Electrician",
      price: 70,
      rating: 4.7,
      location: "Los Angeles",
      image: "https://randomuser.me/api/portraits/men/48.jpg",
    },
    {
      id: 3,
      name: "Clara Smith",
      skill: "Cleaner",
      price: 40,
      rating: 4.2,
      location: "Chicago",
      image: "https://randomuser.me/api/portraits/men/49.jpg",
    },
    {
      id: 4,
      name: "David Lee",
      skill: "Gardener",
      price: 60,
      rating: 4.6,
      location: "New York",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
    },
  ];

  // State for filters
  const [filters, setFilters] = useState({
    skill: "",
    price: "",
    location: "",
    rating: "",
  });

  const [providers, setProviders] = useState(allProviders);

  // Handle filter input change
  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Apply filters
  const applyFilters = () => {
    const filtered = allProviders.filter((p) => {
      return (
        (filters.skill
          ? p.skill.toLowerCase().includes(filters.skill.toLowerCase())
          : true) &&
        (filters.price ? p.price <= parseInt(filters.price) : true) &&
        (filters.location
          ? p.location.toLowerCase().includes(filters.location.toLowerCase())
          : true) &&
        (filters.rating ? p.rating >= parseFloat(filters.rating) : true)
      );
    });
    setProviders(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        🔎 Search & Service
      </h1>

      {/* ---------------- Filters ---------------- */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Filters</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <input
            name="skill"
            placeholder="Skill"
            value={filters.skill}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="price"
            placeholder="Max Price"
            value={filters.price}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="rating"
            placeholder="Min Rating"
            value={filters.rating}
            onChange={handleChange}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <button
          onClick={applyFilters}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Apply Filters
        </button>
      </div>

   

      {/* ---------------- Provider Cards ---------------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className="bg-white rounded-2xl shadow hover:shadow-xl transition duration-300 p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={provider.image}
                alt={provider.name}
                className="w-16 h-16 rounded-full object-cover border"
              />
              <div>
                <h3 className="text-lg font-semibold">{provider.name}</h3>
                <p className="text-sm text-gray-600">{provider.skill}</p>
              </div>
            </div>
            <p className="text-gray-700">⭐ Rating: {provider.rating}</p>
            <p className="text-gray-700">💰 Rate: ${provider.price}/hr</p>
            <p className="text-gray-700">📍 {provider.location}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchServicePage;