import { useEffect, useState } from "react";
import { getTasks, saveTasks } from "./services/taskApi";
import { useDebounce } from "./hooks/useDebounce";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilters";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [status, setStatus] = useState("ALL");
  const [sort, setSort] = useState("date");
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const filteredTasks = tasks
    .filter((t) =>
      status === "ALL" ? true : t.status === status
    )
    .filter((t) =>
      t.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    .sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : new Date(a.dueDate) - new Date(b.dueDate)
    );

  const handleSave = (data) => {
    if (editingTask) {
      setTasks(tasks.map((t) =>
        t.id === editingTask.id ? { ...t, ...data } : t
      ));
      setEditingTask(null);
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          ...data,
          status: "PENDING",
        },
      ]);
    }
  };

  return (
    <div className="container">
      <h1>Task Tracker</h1>

      <SearchBar value={search} onChange={setSearch} />
      <TaskFilters
        status={status}
        setStatus={setStatus}
        sort={sort}
        setSort={setSort}
      />
      <TaskForm
        onSave={handleSave}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />
      <TaskList
        tasks={filteredTasks}
        onToggle={(id) =>
          setTasks(tasks.map((t) =>
            t.id === id
              ? { ...t, status: t.status === "DONE" ? "PENDING" : "DONE" }
              : t
          ))
        }
        onEdit={setEditingTask}
        onDelete={(id) =>
          setTasks(tasks.filter((t) => t.id !== id))
        }
      />
    </div>
  );
}
