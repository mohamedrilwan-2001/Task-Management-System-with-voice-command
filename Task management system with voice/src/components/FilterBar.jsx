import React, { useEffect, useState } from "react";

function FilterBar({ query, setQuery }) {
  const [savedTasks, setSavedTasks] = useState([]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setSavedTasks(storedTasks);
  }, []);

  const handleSearch = () => {
    if (!query.trim()) return; // ✅ Prevent empty searches

    const taskExists = savedTasks.some(
      (task) => task.title.toLowerCase() === query.toLowerCase()
    );

    if (taskExists) {
      alert(`✅ "${query}" is saved in local storage!`);
    } else {
      alert(`❌ "${query}" is NOT saved in local storage!`);
    }
  };

  return (
    <div className="flex space-x-2 items-center">
      <input
        type="text"
        placeholder="Search saved tasks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-3 w-full rounded-md"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-3 rounded-md hover:bg-blue-600 transition"
      >
        🔍 Search
      </button>
    </div>
  );
}

export default FilterBar;
