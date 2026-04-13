import { createContext, useState, ReactNode } from "react";

export type SubTask = {
  id: string;
  title: string;
  status: "pending" | "completed";
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "pending" | "completed";
  subtasks: SubTask[];
};

type TaskContextType = {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "subtasks">) => void;
  editTask: (
    id: string,
    updates: Partial<Omit<Task, "id" | "subtasks">>,
  ) => void;
  deleteTask: (id: string) => void;
  addSubTask: (taskId: string, subtask: Omit<SubTask, "id">) => void;
  deleteSubTask: (taskId: string, subtaskId: string) => void;
  toggleTaskStatus: (id: string) => void;
  toggleSubTaskStatus: (taskId: string, subtaskId: string) => void;
};

export const TaskContext = createContext<TaskContextType | null>(null);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Omit<Task, "id" | "subtasks">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      subtasks: [],
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const editTask = (
    id: string,
    updates: Partial<Omit<Task, "id" | "subtasks">>,
  ) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task)),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const addSubTask = (taskId: string, subtask: Omit<SubTask, "id">) => {
    const newSubTask: SubTask = {
      ...subtask,
      id: Date.now().toString(),
    };
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, subtasks: [...task.subtasks, newSubTask] }
          : task,
      ),
    );
  };

  const deleteSubTask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.filter((st) => st.id !== subtaskId),
            }
          : task,
      ),
    );
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "pending" ? "completed" : "pending",
            }
          : task,
      ),
    );
  };

  const toggleSubTaskStatus = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map((st) =>
                st.id === subtaskId
                  ? {
                      ...st,
                      status: st.status === "pending" ? "completed" : "pending",
                    }
                  : st,
              ),
            }
          : task,
      ),
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        editTask,
        deleteTask,
        addSubTask,
        deleteSubTask,
        toggleTaskStatus,
        toggleSubTaskStatus,
      }}>
      {children}
    </TaskContext.Provider>
  );
};
