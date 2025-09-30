import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // You can use this for global styles
import App from "./App"; // Import your main App component
import reportWebVitals from "./reportWebVitals"; // Optional: For measuring performance

// Render the root of your application
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Measure app performance (for example: reportWebVitals(console.log))
// More info: https://bit.ly/CRA-vitals
reportWebVitals();
