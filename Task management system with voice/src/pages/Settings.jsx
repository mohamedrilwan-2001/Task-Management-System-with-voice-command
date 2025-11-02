import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

function Settings() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="mt-4">
        <p>
          Current Theme: {theme === "dark" ? "Dark Mode 🌙" : "Light Mode ☀"}
        </p>
        <button
          onClick={toggleTheme}
          className="mt-2 p-2 bg-blue-500 text-white rounded transition duration-300"
        >
          Toggle Theme
        </button>
      </div>
      <Link
        to="/"
        className="mt-4 inline-block p-3.5 bg-green-500 text-white rounded transition duration-300 shadow hover:bg-blue-600"
      >
        Go to Home
      </Link>
    </div>
  );
}

export default Settings;
