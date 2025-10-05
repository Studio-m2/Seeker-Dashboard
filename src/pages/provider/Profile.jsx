import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wrench, DollarSign, Clock, X, Camera } from "lucide-react";

export default function Profile() {
  const defaultProfile = {
    name: "John Doe",
    title: "Professional Plumber & Electrician",
    location: "Lahore, Pakistan",
    skills: ["Plumbing Installation", "Electrical Wiring", "Leak Repair & Maintenance"],
    rateHour: 20,
    rateDay: 100,
    availability: "Monday – Friday 9:00 AM to 6:00 PM",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  };

  const [profile, setProfile] = useState(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(defaultProfile);
  const [previewImage, setPreviewImage] = useState(defaultProfile.image);

  // ✅ Load saved data from localStorage when component mounts
  useEffect(() => {
    const savedProfile = localStorage.getItem("providerProfile");
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(parsed);
      setPreviewImage(parsed.image);
    }
  }, []);

  // ✅ Save profile to localStorage whenever updated
  const saveProfileToStorage = (updatedProfile) => {
    localStorage.setItem("providerProfile", JSON.stringify(updatedProfile));
  };

  const handleEdit = () => {
    setEditData(profile);
    setPreviewImage(profile.image);
    setIsEditing(true);
  };

  const handleSave = () => {
    const updated = { ...editData, image: previewImage };
    setProfile(updated);
    saveProfileToStorage(updated); // ✅ save to localStorage
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-8 bg-gradient-to-br from-blue-50 via-white to-yellow-50 rounded-2xl shadow-2xl border border-blue-100 max-w-3xl mx-auto relative"
    >
      {/* Header Section */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative group">
          <img
            src={profile.image}
            alt="Provider"
            className="w-24 h-24 rounded-full object-cover border-4 border-indigo-600 shadow-lg"
          />
          <span className="absolute bottom-2 right-2 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></span>
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <Camera className="text-white" size={22} />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-indigo-900">{profile.name}</h2>
          <p className="text-gray-600 text-lg">{profile.title}</p>
          <p className="text-sm text-gray-500 italic">{profile.location}</p>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/70 backdrop-blur-lg p-5 rounded-xl shadow-inner border border-blue-100"
        >
          <div className="flex items-center gap-3 mb-2">
            <Wrench className="text-indigo-900" size={22} />
            <h3 className="font-semibold text-gray-700 text-lg">Skills</h3>
          </div>
          <ul className="list-disc list-inside text-gray-600 ml-2">
            {profile.skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/70 backdrop-blur-lg p-5 rounded-xl shadow-inner border border-blue-100"
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-indigo-900" size={22} />
            <h3 className="font-semibold text-gray-700 text-lg">Rate</h3>
          </div>
          <p className="text-gray-600 text-lg">
            <strong>${profile.rateHour}</strong> per hour /{" "}
            <strong>${profile.rateDay}</strong> per day
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/70 backdrop-blur-lg p-5 rounded-xl shadow-inner border border-blue-100 md:col-span-2"
        >
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-indigo-900" size={22} />
            <h3 className="font-semibold text-gray-700 text-lg">Availability</h3>
          </div>
          <p className="text-gray-600 text-lg">{profile.availability}</p>
        </motion.div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end mt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleEdit}
          className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-900 transition"
        >
          Edit Profile
        </motion.button>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg relative"
          >
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
            >
              <X size={22} />
            </button>
            <h3 className="text-2xl font-semibold text-indigo-900 mb-4">
              Edit Profile Details
            </h3>

            {/* Image Upload */}
            <div className="flex flex-col items-center mb-4">
              <img
                src={previewImage}
                alt="Preview"
                className="w-24 h-24 rounded-full object-cover border-4 border-indigo-900 mb-2"
              />
              <label className="cursor-pointer bg-indigo-600 text-white px-4 py-1 rounded-full hover:bg-indigo-900 transition text-sm">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Editable Inputs */}
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border p-2 rounded-lg"
              />
              <input
                type="text"
                name="title"
                value={editData.title}
                onChange={handleChange}
                placeholder="Job Title"
                className="w-full border p-2 rounded-lg"
              />
              <input
                type="text"
                name="location"
                value={editData.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border p-2 rounded-lg"
              />
              <input
                type="text"
                name="skills"
                value={editData.skills.join(", ")}
                onChange={(e) =>
                  setEditData((prev) => ({
                    ...prev,
                    skills: e.target.value.split(",").map((s) => s.trim()),
                  }))
                }
                placeholder="Skills (comma-separated)"
                className="w-full border p-2 rounded-lg"
              />
              <div className="flex gap-3">
                <input
                  type="number"
                  name="rateHour"
                  value={editData.rateHour}
                  onChange={handleChange}
                  placeholder="Rate per Hour"
                  className="w-1/2 border p-2 rounded-lg"
                />
                <input
                  type="number"
                  name="rateDay"
                  value={editData.rateDay}
                  onChange={handleChange}
                  placeholder="Rate per Day"
                  className="w-1/2 border p-2 rounded-lg"
                />
              </div>
              <input
                type="text"
                name="availability"
                value={editData.availability}
                onChange={handleChange}
                placeholder="Availability"
                className="w-full border p-2 rounded-lg"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setIsEditing(false)}
                className="px-5 py-2 bg-gray-200 rounded-full hover:bg-gray-300"
              >
                Cancel
              </button>
              
              <button
                onClick={handleSave}
                className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-900"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
