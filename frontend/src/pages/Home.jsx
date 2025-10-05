import React, { useState, useEffect } from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import FilterButtons from "../components/FilterButtons";
import { ToastContainer, toast } from "react-toastify";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks =
    filter === "all"
      ? tasks
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  const notifyAdd = () => toast.success("Task added!");
  const notifyEdit = () => toast.info("Task updated!");
  const notifyDelete = () => toast.error("Task deleted!");
  const notifyComplete = () => toast.success("Task status changed!");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-md transition-transform transform hover:scale-[1.01]">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 tracking-tight">
          To-Do
        </h1>
        <TaskInput tasks={tasks} setTasks={setTasks} notifyAdd={notifyAdd} />
        <FilterButtons filter={filter} setFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          setTasks={setTasks}
          notifyEdit={notifyEdit}
          notifyDelete={notifyDelete}
          notifyComplete={notifyComplete}
        />
      </div>

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default Home;
