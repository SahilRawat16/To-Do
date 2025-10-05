import React from "react";
import { FiEdit, FiTrash2, FiCheckCircle, FiCircle } from "react-icons/fi";

function Task({ task, toggleComplete, editTask, deleteTask }) {
  return (
    <li
      className={`flex justify-between items-center gap-3 p-4 rounded-2xl border border-gray-100 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-300 group`}
    >
      {/* Task Left Side */}
      <div
        className="flex items-center gap-3 flex-1 cursor-pointer select-none"
        onClick={() => toggleComplete(task.id)}
      >
        {task.completed ? (
          <FiCheckCircle className="text-green-500 text-2xl transition-all" />
        ) : (
          <FiCircle className="text-gray-300 text-2xl transition-all group-hover:text-blue-400" />
        )}
        <span
          className={`text-base sm:text-lg font-medium transition-colors ${
            task.completed
              ? "line-through text-gray-400"
              : "text-gray-800 group-hover:text-gray-900"
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => editTask(task.id)}
          className="text-yellow-500 hover:text-yellow-600 transition-transform transform hover:scale-110"
          title="Edit Task"
        >
          <FiEdit className="text-lg sm:text-xl" />
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:text-red-600 transition-transform transform hover:scale-110"
          title="Delete Task"
        >
          <FiTrash2 className="text-lg sm:text-xl" />
        </button>
      </div>
    </li>
  );
}

export default Task;
