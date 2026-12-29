import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import ItemList from "../components/ItemList";
import { deleteItem } from "../services/item.service";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  async function load() {
    try { const [s, items] = await Promise.all([getDashboardStats(), getItems()]); setStats(s); setRecent(items.slice(0, 3)); setError(""); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);
  async function remove(id) { if (confirm("Delete this report?")) { await deleteItem(id); load(); } }
  const cards = stats ? [
    ["Total Reports", stats.totalReports, "all reports"],
    ["Lost Items", stats.totalLostItems, "reported lost"],
    ["Found Items", stats.totalFoundItems, "reported found"],
    ["Open Reports", stats.totalOpenReports, "need attention"],
    ["Returned Items", stats.totalReturnedItems, "successfully returned"]
  ] : [];
  return <section>
    <div className="hero"><div><p className="eyebrow">YOUR CAMPUS, CONNECTED</p><h1>Lost something?<br/><span>Let's find it.</span></h1><p className="hero-copy">A community-powered space to report, discover, and reunite lost belongings.</p><div className="hero-actions"><Link className="button white" to="/report">＋ Report an Item</Link><Link className="hero-link" to="/browse">Explore reports →</Link></div></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-emoji">🎒</div><span className="float-tag tag-one">Found it!</span><span className="float-tag tag-two">Reunited ♥</span></div></div>
    <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>Portal overview</h2></div><span className="muted">Live report statistics</span></div>
    {error && <p className="error">{error}. Check that the backend and MongoDB are running.</p>}
    <div className="stats-grid">{cards.map(([label, value, note], i) => <div className="stat-card" key={label}><span className={`stat-icon stat-${i}`}>{["▦","⌕","✓","◷","♥"][i]}</span><p>{label}</p><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="section-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Latest reports</h2></div><Link className="text-link" to="/browse">View all →</Link></div>
    <ItemList items={recent} onDelete={remove}/>
  </section>;
}
