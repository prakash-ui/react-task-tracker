import { useEffect, useState } from "react";

export default function TaskForm({ onSave, editingTask, onCancel }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDueDate(editingTask.dueDate);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, dueDate });
    setTitle("");
    setDueDate("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        required
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        required
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button type="submit">
        {editingTask ? "Update" : "Add"}
      </button>
      {editingTask && <button onClick={onCancel}>Cancel</button>}
    </form>
  );
}
