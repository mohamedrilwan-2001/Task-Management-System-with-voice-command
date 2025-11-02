import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskList() {
  const { tasks } = useContext(TaskContext);

  // Remove duplicate tasks based on title
  const uniqueTasks = tasks.reduce((acc, task) => {
    console.log("task:",tasks)
    if (!acc.some((t) => t.title === task.title)) {
      acc.push(task);
    }
    console.log("acc:",acc)
    return acc;
  }, []);

  return (
    <div className="space-y-2">
      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id} className="p-2 bg-white dark:bg-gray-800 shadow rounded">
            {task.title}
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
