import React, { useState, useEffect } from "react";

export default function Portfolio() {
  const [images, setImages] = useState([]);
  const [saved, setSaved] = useState(false);

  // ✅ Load saved images from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("portfolioImages");
    if (stored) setImages(JSON.parse(stored));
  }, []);

  // ✅ Handle image upload
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newImages]);
    setSaved(false);
  };

  // ✅ Save to localStorage
  const handleSave = () => {
    localStorage.setItem("portfolioImages", JSON.stringify(images));
    setSaved(true);
  };

  // ✅ Delete image
  const handleDelete = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    setSaved(false);
  };

  return (
    <div className="p-8 bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-2xl shadow-xl min-h-[80vh]">
      <h2 className="text-3xl font-bold text-indigo-900 mb-6 text-center">
        Your Portfolio
      </h2>

      <div className="flex flex-col items-center mb-6">
        <label className="bg-indigo-600 text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-indigo-900 transition">
          Upload Images
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Gallery */}
      {images.length === 0 ? (
        <p className="text-center text-gray-500">
          No images uploaded yet. Start by adding your work!
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative group border rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={src}
                alt={`work-${index}`}
                className="w-full h-40 object-cover"
              />
              <button
                onClick={() => handleDelete(index)}
                className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Save Button */}
      <div className="text-center mt-8">
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Save Portfolio
        </button>
        
        {saved && (
          <p className="text-green-600 mt-3 font-medium">
           Portfolio saved successfully!
          </p>
        )}
      </div>
    </div>
  );
}
