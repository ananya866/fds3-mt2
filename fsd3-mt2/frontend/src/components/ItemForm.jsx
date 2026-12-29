import { useState } from "react";

const initial = {
  itemName: "", description: "", reportType: "Lost", category: "Electronics",
  location: "", reportDate: new Date().toISOString().slice(0, 10),
  studentName: "", rollNumber: "", contactEmail: ""
};

export default function ItemForm({ onSubmit, submitLabel = "Submit Report" }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setError("");
    try { await onSubmit(form); setForm(initial); }
    catch (err) { setError(err.message); }
  }
  return (
    <form className="form-card" onSubmit={submit}>
      {error && <p className="error">{error}</p>}
      <div className="form-grid">
        <label>Item Name *<input name="itemName" value={form.itemName} onChange={change} required /></label>
        <label>Report Type *<select name="reportType" value={form.reportType} onChange={change}><option>Lost</option><option>Found</option></select></label>
        <label>Category *<select name="category" value={form.category} onChange={change}>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Location *<input name="location" value={form.location} onChange={change} placeholder="e.g. Library" required /></label>
        <label>Date *<input type="date" name="reportDate" value={form.reportDate} onChange={change} required /></label>
        <label>Student Name *<input name="studentName" value={form.studentName} onChange={change} required /></label>
        <label>Roll Number *<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
        <label>Contact Email *<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required /></label>
        <label className="full">Description *<textarea name="description" value={form.description} onChange={change} rows="4" required /></label>
      </div>
      <button className="button primary" type="submit">{submitLabel}</button>
    </form>
  );
}
