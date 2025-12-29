export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="input"
      placeholder="Search tasks..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
