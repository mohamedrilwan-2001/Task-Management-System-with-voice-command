import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import React from "react";
import DragDrop from "../components/DragDrop";
import { Link } from "react-router-dom";

function Split() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [query, setQuery] = useState("");

  // Ensure tasks array is initialized before filtering
  const filteredTasks = Array.isArray(tasks)
    ? tasks.filter((task) =>
        task?.title?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="p-4 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-center">Saved Task From Local Storage</h1>

      {/* DragDrop Component */}
      <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow">
        <DragDrop tasks={filteredTasks} setTasks={setTasks} />
      </div>

      {/* Navigation Button */}
      <div className="flex justify-center">
        <Link
          to="/"
          className="px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-blue-600 transition-all duration-300 text-center w-full md:w-auto"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default Split;
