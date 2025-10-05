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
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 mb-6">
      <input
        type="text"
        className="flex-1 p-3 sm:p-3.5 rounded-xl sm:rounded-l-xl sm:rounded-r-none border border-gray-200 bg-white/70 backdrop-blur-sm shadow-sm placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addTask()}
      />
      <button
        className="bg-blue-500 text-white px-5 py-3 sm:py-0 rounded-xl sm:rounded-r-xl sm:rounded-l-none shadow-md hover:bg-blue-600 hover:shadow-lg flex items-center justify-center transition-all duration-200 active:scale-95"
        onClick={addTask}
        title="Add Task"
      >
        <FiPlus className="text-lg sm:text-xl" />
        <span className="hidden sm:inline ml-2 font-medium">Add</span>
      </button>
    </div>
  );
}

export default TaskInput;
