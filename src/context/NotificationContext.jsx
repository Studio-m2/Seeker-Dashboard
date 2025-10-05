import React, { createContext, useState, useEffect } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [newMessage, setNewMessage] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(saved);
  }, []);

  // Save to localStorage when updated
  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  const playSound = () => {
    const audio = new Audio(
      "https://cdn.pixabay.com/download/audio/2022/03/15/audio_6b4cfb49b8.mp3?filename=notification-199582.mp3"
    );
    audio.play().catch(() => {});
  };

  // 🔔 Function to trigger a new notification
  const addNotification = (message) => {
    const newNote = { id: Date.now(), message, time: new Date().toLocaleString() };
    setNotifications((prev) => [newNote, ...prev]);
    setNewMessage(message);
    setShowPopup(true);
    playSound();

    // Hide popup after 4 seconds
    setTimeout(() => setShowPopup(false), 4000);
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification }}>
      {children}

      {/* 🔔 Popup Notification */}
      {showPopup && (
        <div className="fixed top-6 right-6 z-50 bg-indigo-900 text-white px-6 py-4 rounded-xl shadow-lg animate-fadeIn">
          <p className="font-semibold">🔔 {newMessage}</p>
        </div>
      )}
    </NotificationContext.Provider>
  );
};
