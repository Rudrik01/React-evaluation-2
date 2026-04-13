import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const taskCtx = useContext(TaskContext);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  if (!taskCtx || !auth) return null;

  const { tasks, addTask, deleteTask, toggleTaskStatus } = taskCtx;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  const handleAddTask = () => {
    if (newTask.title.trim()) {
      addTask({ ...newTask, status: "pending" });
      setNewTask({ title: "", description: "" });
      setShowAddForm(false);
    }
  };

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}>
        <h1>Task Tracker</h1>
        <button onClick={handleLogout} style={{ padding: "8px 16px" }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            padding: "10px 20px",

            marginRight: "10px",
          }}>
          {showAddForm ? "Cancel" : "Add Task"}
        </button>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          style={{ padding: "10px" }}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {showAddForm && (
        <div
          style={{
            border: "1px solid white",
            padding: "20px",
            marginBottom: "20px",
          }}>
          <h3>Add New Task</h3>
          <input
            type="text"
            placeholder="Task Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            style={{
              display: "block",
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
            }}
          />
          <textarea
            placeholder="Task Description"
            value={newTask.description}
            onChange={(e) =>
              setNewTask({ ...newTask, description: e.target.value })
            }
            style={{
              display: "block",
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
              minHeight: "60px",
            }}
          />
          <button onClick={handleAddTask} style={{ padding: "10px 20px" }}>
            Add Task
          </button>
        </div>
      )}

      <div>
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            style={{
              border: "1px solid white",
              padding: "15px",
              marginBottom: "10px",
            }}
            onClick={() => navigate(`/dashboard/${task.id}`)}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <h3>{task.title}</h3>
              <div>
                <span
                  style={{
                    marginRight: "10px",
                    color: task.status === "completed" ? "green" : "orange",
                  }}>
                  {task.status}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleTaskStatus(task.id);
                  }}
                  style={{
                    marginRight: "5px",
                    padding: "5px 10px",
                  }}>
                  Change
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTask(task.id);
                  }}
                  style={{
                    padding: "5px 10px",

                    backgroundColor: "red",
                    color: "white",
                  }}>
                  Delete
                </button>
              </div>
            </div>
            <p>{task.description}</p>
            {task.subtasks.length > 0 && (
              <div>
                <strong>Subtasks:</strong>
                <ul>
                  {task.subtasks.map((st) => (
                    <li
                      key={st.id}
                      style={{
                        color: st.status === "completed" ? "green" : "orange",
                      }}>
                      {st.title} ({st.status})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
