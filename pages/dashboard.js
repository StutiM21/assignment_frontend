import { useEffect, useState } from "react";
import axios from "axios";
import { getToken, logout } from "../utils/auth";
import "tailwindcss/tailwind.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) return (window.location.href = "/login");

    axios
      .get("http://localhost:5000/me", { headers: { Authorization: "Bearer " + token } })
      .then((res) => {
        setUser(res.data);
        loadTasks();
      })
      .catch(() => {
        logout();
        window.location.href = "/login";
      });
  }, []);

  const loadTasks = async () => {
    const token = getToken();
    try {
      const res = await axios.get("http://localhost:5000/task", {
        headers: { Authorization: "Bearer " + token },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    const token = getToken();
    await axios.post(
      "http://localhost:5000/task",
      { title: newTask.trim() },
      { headers: { Authorization: "Bearer " + token } }
    );
    setNewTask("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    const token = getToken();
    await axios.delete(`http://localhost:5000/task/${id}`, {
      headers: { Authorization: "Bearer " + token },
    });
    loadTasks();
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditingText(t.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEdit = async () => {
    if (!editingText.trim()) return;
    const token = getToken();
    await axios.put(
      `http://localhost:5000/task/${editingId}`,
      { title: editingText.trim() },
      { headers: { Authorization: "Bearer " + token } }
    );
    cancelEdit();
    loadTasks();
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!user) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="bg-white shadow-md p-6 rounded-xl mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name} 👋</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
        <button
          onClick={() => {
            logout();
            window.location.href = "/login";
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* TASK CARD */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>

        {/* Search Box */}
        <input
          className="w-full p-2 border rounded-lg mb-4 focus:ring focus:ring-blue-300"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Add Task */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 p-2 border rounded-lg focus:ring focus:ring-blue-300"
            placeholder="Add new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            onClick={addTask}
          >
            Add
          </button>
        </div>

        {/* TASK LIST */}
        <ul className="space-y-3">
          {filtered.map((t) => (
            <li
              key={t.id}
              className="bg-gray-50 p-3 rounded-lg flex justify-between items-center border"
            >
              {editingId === t.id ? (
                <div className="flex w-full gap-2">
                  <input
                    className="flex-1 p-2 border rounded-lg"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                  <button
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    onClick={saveEdit}
                  >
                    Save
                  </button>
                  <button
                    className="px-3 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <span className="font-medium">{t.title}</span>
                  <div className="space-x-2">
                    <button
                      className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                      onClick={() => startEdit(t)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      onClick={() => deleteTask(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
