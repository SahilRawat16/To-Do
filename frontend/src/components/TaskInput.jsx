import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";

function TaskInput({ tasks, setTasks, notifyAdd }) {
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    const newTask = { id: Date.now(), text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput("");
    notifyAdd();
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        className="flex-1 p-3 border border-gray-300 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button
        className="bg-blue-500 text-white px-5 rounded-r-xl hover:bg-blue-600 shadow-md flex items-center justify-center transition-transform transform hover:scale-105"
        onClick={addTask}
        title="Add Task"
      >
        <FiPlus className="text-lg" />
      </button>
    </div>
  );
}

export default TaskInput;
