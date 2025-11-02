import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import { ThemeContext } from "../context/ThemeContext";
import React from "react";
import FilterBar from "../components/FilterBar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { Link } from "react-router-dom";

function Home() {
  const { tasks, setTasks } = useContext(TaskContext);
  const { theme } = useContext(ThemeContext);
  const [query, setQuery] = useState("");

  const filteredTasks = (tasks || []).filter((task) =>
    task?.title?.toLowerCase().includes(query.toLowerCase())
  );

  const addTask = (newTask) => {
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 px-4 py-8 sm:py-12 lg:py-16 ${
        theme === "dark" ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="p-6 max-w-xl w-full bg-white text-black rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center">Task Manager</h1>

        {/* ✅ Fields & Task List */}
        <div className="space-y-4">
          <FilterBar query={query} setQuery={setQuery} />
          <TaskForm onAddTask={addTask} />
          <TaskList tasks={filteredTasks} />
        </div>

        {/* ✅ Buttons Section */}
        <div className="flex flex-col md:flex-row gap-3 mt-4">
          <Link
            to="/settings"
            className="h-10 px-4 text-sm bg-blue-500 text-white rounded w-full md:w-auto text-center flex items-center justify-center"
          >
            Go to Settings
          </Link>

          <Link
            to="/split"
            className="h-10 px-4 text-sm bg-green-500 text-white rounded w-full md:w-auto text-center flex items-center justify-center"
          >
            Go to Split
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
