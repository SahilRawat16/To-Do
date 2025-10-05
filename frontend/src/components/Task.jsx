import React from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

function Task({ task, toggleComplete, editTask, deleteTask }) {
  return (
    <li
      className={`flex justify-between items-center mb-3 p-3 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow bg-white`}
    >
      <span
        className={`flex-1 cursor-pointer ${
          task.completed ? "line-through text-gray-400" : "text-gray-800"
        }`}
        onClick={() => toggleComplete(task.id)}
      >
        {task.text}
      </span>
      <div className="flex gap-3">
        <button
          onClick={() => editTask(task.id)}
          className="text-yellow-500 hover:text-yellow-700 text-lg transition-transform transform hover:scale-110"
          title="Edit Task"
        >
          <FiEdit />
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:text-red-700 text-lg transition-transform transform hover:scale-110"
          title="Delete Task"
        >
          <FiTrash2 />
        </button>
      </div>
    </li>
  );
}

export default Task;
