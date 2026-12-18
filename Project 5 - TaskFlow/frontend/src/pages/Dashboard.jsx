import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [filter, setFilter] = useState("ALL");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch {
      setError("Unable to load tasks. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/tasks", {
        title,
        description,
        priority,
      });

      setTitle("");
      setDescription("");
      setPriority("MEDIUM");
      await loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add task");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      await loadTasks();
    } catch {
      setError("Could not update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
    } catch {
      setError("Could not delete task");
    }
  };

  const filteredTasks =
    filter === "ALL"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const completed = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "PENDING"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  if (loading) return <p className="loading">Loading tasks...</p>;

  return (
    <div className="dashboard">
      <header className="topbar">
        <h2>TaskFlow</h2>
        <div>
          <span>Welcome, {user?.name}</span>
          <button className="logout" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="main-content">
        <h1>My Dashboard</h1>
        <p>Manage your daily tasks in one place.</p>

        <section className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </section>

        <section className="task-form">
          <h2>Create New Task</h2>

          <form onSubmit={addTask}>
            <input
              placeholder="Task title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="LOW">Low Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="HIGH">High Priority</option>
            </select>

            <button type="submit">+ Add Task</button>
          </form>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="task-list">
          <div className="task-heading">
            <h2>My Tasks</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="ALL">All Tasks</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          {filteredTasks.length === 0 ? (
            <p>No tasks found. Create your first task!</p>
          ) : (
            filteredTasks.map((task) => (
              <article className="task-card" key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <small>Priority: {task.priority}</small>
                  <p className="status">Status: {task.status}</p>
                </div>

                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(e) =>
                      updateStatus(task.id, e.target.value)
                    }
                  >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;