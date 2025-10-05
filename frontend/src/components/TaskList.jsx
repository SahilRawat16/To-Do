import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiClipboard } from "react-icons/fi";
import Task from "./Task";

function TaskList({ tasks, setTasks, notifyEdit, notifyDelete, notifyComplete }) {
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    notifyComplete();
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    notifyDelete();
  };

  const editTask = (id) => {
    const taskText = prompt("✏️ Edit your task:", tasks.find((t) => t.id === id).text);
    if (taskText !== null && taskText.trim() !== "") {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, text: taskText.trim() } : t)));
      notifyEdit();
    }
  };

  if (!tasks.length)
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-400">
        <FiClipboard className="text-4xl mb-2" />
        <p className="text-center text-sm sm:text-base">
          No tasks yet — add one to get started!
        </p>
      </div>
    );

  return (
    <ul className="space-y-3">
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.li
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Task
              task={task}
              toggleComplete={toggleComplete}
              editTask={editTask}
              deleteTask={deleteTask}
            />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default TaskList;
