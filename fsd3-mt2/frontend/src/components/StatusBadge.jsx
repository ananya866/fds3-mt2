export default function StatusBadge({ status }) {
  return <span className={`status status-${(status || "open").toLowerCase()}`}>{status}</span>;
}
