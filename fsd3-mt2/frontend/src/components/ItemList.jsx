import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty">No reports found. Try changing your filters or report an item.</div>;
  return <div className="item-grid">{items.map(item => (
    <article className="item-card" key={item._id}>
      <div className="item-card-top"><span className={`type-pill ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
      <h3>{item.itemName}</h3><p className="muted">{item.category} · {item.location}</p>
      <p className="description">{item.description}</p>
      <div className="item-card-bottom"><span className="muted">By {item.studentName}</span><div className="actions"><Link className="text-link" to={`/items/${item._id}`}>Details</Link><button className="delete-link" onClick={() => onDelete(item._id)}>Delete</button></div></div>
    </article>
  ))}</div>;
}
