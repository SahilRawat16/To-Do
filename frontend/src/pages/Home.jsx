import React, { useState, useEffect } from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import FilterButtons from "../components/FilterButtons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaClipboardCheck } from "react-icons/fa"; // ✅ Icon for logo

function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load tasks from local storage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  // Save tasks to local storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Filter logic
  const filteredTasks =
    filter === "all"
      ? tasks
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  // Toast notifications
  const notifyAdd = () => toast.success("✅ Task added successfully!");
  const notifyEdit = () => toast.info("✏️ Task updated!");
  const notifyDelete = () => toast.error("🗑️ Task deleted!");
  const notifyComplete = () => toast.success("🎯 Task marked complete!");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center px-4 py-10 font-[Inter]">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 sm:p-8 border border-gray-100 transition-all duration-300 hover:shadow-2xl">
        
        {/* ✅ Logo Section */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-blue-500 text-white p-3 rounded-full shadow-md">
            <FaClipboardCheck className="text-2xl sm:text-3xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 tracking-tight text-center">
            My To-Do
          </h1>
        </div>

        {/* Input Section */}
        <div className="mb-6">
          <TaskInput tasks={tasks} setTasks={setTasks} notifyAdd={notifyAdd} />
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          <FilterButtons filter={filter} setFilter={setFilter} />
        </div>

        {/* Task List */}
        <div className="mt-4">
          <TaskList
            tasks={filteredTasks}
            setTasks={setTasks}
            notifyEdit={notifyEdit}
            notifyDelete={notifyDelete}
            notifyComplete={notifyComplete}
          />
        </div>
      </div>

      {/* Toast Notification */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </div>
  );
}

export default Home;
