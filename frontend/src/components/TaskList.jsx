import React from "react";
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
    const taskText = prompt("Edit task:", tasks.find((t) => t.id === id).text);
    if (taskText !== null) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, text: taskText } : t)));
      notifyEdit();
    }
  };

  if (!tasks.length)
    return <p className="text-center text-gray-400 mt-4">No tasks to show</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          editTask={editTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
