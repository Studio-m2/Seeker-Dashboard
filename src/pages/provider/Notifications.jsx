import React, { useContext } from "react";
import { NotificationContext } from "../../context/NotificationContext";


export default function Notifications() {
  const { notifications } = useContext(NotificationContext);

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold text-indigo-900 mb-4">All Notifications</h2>
      {notifications.length > 0 ? (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="border border-blue-200 rounded-md p-3 hover:bg-blue-50 transition"
            >
              <p>{n.message}</p>
              <span className="text-sm text-gray-500">{n.time}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No notifications yet.</p>
      )}
    </div>
  );
}
