import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-icon">⌕</span><span>Campus<span className="brand-light">Connect</span><small>LOST & FOUND PORTAL</small></span></div>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/report">Report Item</NavLink>
          <NavLink to="/browse">Browse Items</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/browse" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
      <footer className="footer">Campus Lost & Found Portal · Student: <strong>ADD YOUR NAME</strong> · Roll No.: <strong>ADD YOUR ROLL NUMBER</strong></footer>
    </div>
  );
}
