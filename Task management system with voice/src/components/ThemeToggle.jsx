import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full transition duration-300 bg-gray-200 dark:bg-gray-800 text-xl"
    >
      {theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
    </button>
  );
}

export default ThemeToggle;
