import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) return <p>No tasks found.</p>;

  return tasks.map((task) => (
    <TaskItem
      key={task.id}
      task={task}
      onToggle={onToggle}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  ));
}
