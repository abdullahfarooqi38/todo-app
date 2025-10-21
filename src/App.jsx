import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);

  // Load todos on mount
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // Auto save whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const toggleFinished = () => setShowFinished((prev) => !prev);

  const handleAdd = () => {
    if (!todo.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: uuidv4(), todo: todo.trim(), isCompleted: false },
    ]);
    setTodo("");
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (id) => {
    const t = todos.find((i) => i.id === id);
    setTodo(t.todo);
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckbox = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-6 bg-gradient-to-br from-violet-200 to-violet-100 min-h-[80vh] max-w-xl shadow-lg transition-all">
        <div className="addTodo flex flex-col gap-4">
          <h1 className="text-4xl font-bold text-center text-violet-800">
            ✨ iTask - Manage Your Todos
          </h1>
          <div className="flex gap-2">
            <input
              onChange={(e) => setTodo(e.target.value)}
              onKeyDown={handleKeyDown}
              value={todo}
              type="text"
              placeholder="Write your task..."
              className="flex-1 bg-white rounded-lg h-11 text-lg px-4 border-2 border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
            />
            <button
              onClick={handleAdd}
              disabled={todo.trim().length < 1}
              className="bg-violet-800 hover:bg-violet-950 disabled:bg-violet-400 px-4 py-2 font-bold text-white rounded-lg transition-all duration-300"
            >
              Add
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <input
            onChange={toggleFinished}
            type="checkbox"
            checked={showFinished}
            className="w-5 h-5 accent-violet-600 cursor-pointer"
          />
          <label className="text-violet-800 font-semibold select-none">
            Show Finished
          </label>
        </div>

        <h2 className="text-2xl font-bold mt-5 text-violet-800">Your Todos</h2>
        <div className="todos mt-3 space-y-3">
          {todos.length === 0 && (
            <p className="my-5 text-xl text-violet-400 text-center">
              No Todos Yet 📝
            </p>
          )}
          {todos.map((item) =>
            showFinished || !item.isCompleted ? (
              <div
                key={item.id}
                className="todo flex justify-between items-center bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-all border border-violet-200"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.isCompleted}
                    onChange={() => handleCheckbox(item.id)}
                    className="w-5 h-5 accent-violet-600 cursor-pointer"
                  />
                  <span
                    className={`${
                      item.isCompleted
                        ? "line-through text-green-500 select-none"
                        : "text-violet-800"
                    } text-lg`}
                  >
                    {item.todo}
                  </span>
                </div>
                <div className="buttons flex gap-2">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="flex items-center gap-1 bg-violet-700 hover:bg-violet-900 px-3 py-1 rounded-lg text-white transition-all"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className={`${
                      item.isCompleted
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    } px-3 py-1 rounded-lg text-white transition-all`}
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </>
  );
}

export default App;
