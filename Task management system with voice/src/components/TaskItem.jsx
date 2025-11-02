import React from "react";

function TaskItem({ task, onComplete, onDelete }) {
  return (
    <div className="flex justify-between p-2 border-b">
      <span className={task.completed ? "line-through" : ""}>{task.title}</span>
      <div>
        <button onClick={() => onComplete(task.id)}>✔</button>
        <button onClick={() => onDelete(task.id)}>✖</button>
      </div>
    </div>
  );
}

export default TaskItem;