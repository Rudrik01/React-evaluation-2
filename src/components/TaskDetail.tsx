import { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import type { Task } from "../context/TaskContext";

export default function TaskDetail() {
  const { taskId } = useParams<{ taskId: string }>();
  const taskCt = useContext(TaskContext);
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: "", description: "" });
  const [newSubTask, setNewSubTask] = useState("");

  useEffect(() => {
    if (taskCt && taskId) {
      const foundTask = taskCt.tasks.find((t) => t.id === taskId);
      if (foundTask) {
        setTask(foundTask);
        setEditForm({
          title: foundTask.title,
          description: foundTask.description,
        });
      }
    }
  }, [taskCt, taskId]);

  if (!taskCt || !task) return <div>Task not found</div>;

  const {
    editTask,
    addSubTask,
    deleteSubTask,
    toggleSubTaskStatus,
    toggleTaskStatus,
  } = taskCt;

  const handleEdit = () => {
    if (taskId) {
      editTask(taskId, editForm);
      setTask({ ...task, ...editForm });
      setIsEditing(false);
    }
  };

  const handleAddSubTask = () => {
    if (taskId && newSubTask.trim()) {
      addSubTask(taskId, { title: newSubTask, status: "pending" });
      setTask({
        ...task,
        subtasks: [
          ...task.subtasks,
          { id: Date.now().toString(), title: newSubTask, status: "pending" },
        ],
      });
      setNewSubTask("");
    }
  };

  const handleDeleteSubTask = (subtaskId: string) => {
    if (taskId) {
      deleteSubTask(taskId, subtaskId);
      setTask({
        ...task,
        subtasks: task.subtasks.filter((st) => st.id !== subtaskId),
      });
    }
  };

  const handleToggleSubTask = (subtaskId: string) => {
    if (taskId) {
      toggleSubTaskStatus(taskId, subtaskId);
      setTask({
        ...task,
        subtasks: task.subtasks.map((st) =>
          st.id === subtaskId
            ? {
                ...st,
                status: st.status === "pending" ? "completed" : "pending",
              }
            : st,
        ),
      });
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "8px 16px",
          marginBottom: "20px",
        }}>
        Back to Dashboard
      </button>

      <div style={{ border: "1px solid white", padding: "20px" }}>
        {isEditing ? (
          <div>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) =>
                setEditForm({ ...editForm, title: e.target.value })
              }
              style={{
                display: "block",
                width: "100%",
                padding: "8px",
                marginBottom: "10px",
              }}
            />
            <textarea
              value={editForm.description}
              onChange={(e) =>
                setEditForm({ ...editForm, description: e.target.value })
              }
              style={{
                display: "block",
                width: "100%",
                padding: "8px",
                marginBottom: "10px",
                minHeight: "100px",
              }}
            />
            <button
              onClick={handleEdit}
              style={{
                padding: "10px 20px",
                marginRight: "10px",
              }}>
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              style={{ padding: "10px 20px" }}>
              Cancel
            </button>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}>
              <h1>{task.title}</h1>
              <div>
                <span
                  style={{
                    marginRight: "10px",
                    color: task.status === "completed" ? "green" : "orange",
                  }}>
                  Status: {task.status}
                </span>
                <button
                  onClick={() => toggleTaskStatus(task.id)}
                  style={{
                    padding: "5px 10px",

                    marginRight: "5px",
                  }}>
                  Change Status
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  style={{ padding: "5px 10px" }}>
                  Edit
                </button>
              </div>
            </div>
            <p>{task.description}</p>
          </div>
        )}

        <div style={{ marginTop: "20px" }}>
          <h3>Subtasks</h3>
          <div style={{ marginBottom: "10px" }}>
            <input
              type="text"
              placeholder="New subtask"
              value={newSubTask}
              onChange={(e) => setNewSubTask(e.target.value)}
              style={{ padding: "8px", width: "70%", marginRight: "10px" }}
            />
            <button onClick={handleAddSubTask} style={{ padding: "8px 16px" }}>
              Add Subtask
            </button>
          </div>
          <ul>
            {task.subtasks.map((st) => (
              <li
                key={st.id}
                style={{
                  marginBottom: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                <span
                  style={{
                    color: st.status === "completed" ? "green" : "orange",
                  }}>
                  {st.title} ({st.status})
                </span>
                <div>
                  <button
                    onClick={() => handleToggleSubTask(st.id)}
                    style={{
                      padding: "5px 10px",

                      marginRight: "5px",
                    }}>
                    Change
                  </button>
                  <button
                    onClick={() => handleDeleteSubTask(st.id)}
                    style={{
                      padding: "5px 10px",

                      backgroundColor: "red",
                      color: "white",
                    }}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
