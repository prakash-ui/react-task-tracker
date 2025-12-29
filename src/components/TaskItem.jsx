export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`task ${task.status}`}>
      <label>
        <input
          type="checkbox"
          checked={task.status === "DONE"}
          onChange={() => onToggle(task.id)}
        />
        {task.title} — {task.dueDate}
      </label>

      <div>
        <button onClick={() => onEdit(task)}>Edit</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
