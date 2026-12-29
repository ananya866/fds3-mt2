import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getItem, updateItem } from "../services/item.service";
import StatusBadge from "../components/StatusBadge";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { getItem(id).then(setItem).catch(e => setError(e.message)); }, [id]);
  async function changeStatus(status) {
    try { const updated = await updateItem(id, { status }); setItem(updated); }
    catch (e) { setError(e.message); }
  }
  if (error) return <section className="page-section"><p className="error">{error}</p><Link to="/browse">← Back to reports</Link></section>;
  if (!item) return <p className="page-section">Loading item details...</p>;
  return <section className="page-section"><Link className="text-link" to="/browse">← Back to reports</Link><div className="detail-card"><div className="item-card-top"><span className={`type-pill ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status}/></div><p className="eyebrow">ITEM REPORT DETAILS</p><h1 className="page-title">{item.itemName}</h1><p className="page-intro">{item.description}</p><div className="detail-grid">{[["Category",item.category],["Location",item.location],["Report date",new Date(item.reportDate).toLocaleDateString()],["Student name",item.studentName],["Roll number",item.rollNumber],["Contact email",item.contactEmail]].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div><div className="status-controls"><strong>Update report status</strong><button className="button secondary" disabled={item.status==="Open"} onClick={()=>changeStatus("Open")}>Open</button><button className="button secondary" disabled={item.status==="Claimed"} onClick={()=>changeStatus("Claimed")}>Claimed</button><button className="button primary" disabled={item.status==="Returned"} onClick={()=>changeStatus("Returned")}>Returned</button></div></div></section>;
}
