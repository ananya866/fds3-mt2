import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: "", reportType: "", category: "" });
  const [error, setError] = useState("");
  async function load() { try { setItems(await getItems(filters)); setError(""); } catch (e) { setError(e.message); } }
  useEffect(() => { load(); }, [filters.search, filters.reportType, filters.category]);
  async function remove(id) { if (confirm("Are you sure you want to delete this report?")) { await deleteItem(id); load(); } }
  return <section className="page-section"><p className="eyebrow">COMMUNITY REPORTS</p><h1 className="page-title">Browse items</h1><p className="page-intro">Search reports and filter by type or category.</p>
    <div className="filters"><input placeholder="Search by item name..." value={filters.search} onChange={e => setFilters({...filters, search:e.target.value})}/><select value={filters.reportType} onChange={e => setFilters({...filters, reportType:e.target.value})}><option value="">All types</option><option>Lost</option><option>Found</option></select><select value={filters.category} onChange={e => setFilters({...filters, category:e.target.value})}><option value="">All categories</option>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x=><option key={x}>{x}</option>)}</select></div>
    {error && <p className="error">{error}</p>}<p className="muted result-count">{items.length} report(s) found</p><ItemList items={items} onDelete={remove}/>
  </section>;
}
