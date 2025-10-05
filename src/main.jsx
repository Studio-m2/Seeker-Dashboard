import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx"; 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrap your whole app with NotificationProvider */}
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </StrictMode>
);
