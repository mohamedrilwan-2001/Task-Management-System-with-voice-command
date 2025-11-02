import React, { useState } from "react";
import useSpeechToText from "../utils/useSpeechToText";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const { toggleListening, transcript, isListening, resetTranscript } = useSpeechToText();

  const handleSubmit = (e) => {
    e.preventDefault();
    const taskTitle = transcript || title;
    if (!taskTitle.trim()) return;

    const newTask = { id: Date.now(), title: taskTitle, completed: false };
    onAddTask(newTask);
    setTitle(""); 
    resetTranscript(); // ✅ Clear transcript after task is added
  };

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2">
      <input
        type="text"
        className="border p-2 w-full"
        placeholder="Add a task..."
        value={transcript || title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="button"
        onClick={toggleListening}
        className={`p-2 rounded ${isListening ? "bg-red-500 text-white" : "bg-gray-200"}`}
      >
        🎤
      </button>
      <button type="submit" className="p-2 bg-blue-500 text-white">Add</button>
    </form>
  );
}
export default TaskForm;
