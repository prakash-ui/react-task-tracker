export default function TaskFilters({ status, setStatus, sort, setSort }) {
  return (
    <div className="filters">
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="ALL">All</option>
        <option value="PENDING">Pending</option>
        <option value="DONE">Done</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="date">Sort by Date</option>
        <option value="title">Sort by Title</option>
      </select>
    </div>
  );
}
