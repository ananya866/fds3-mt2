import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

export default function ReportItem() {
  const navigate = useNavigate();
  async function submit(data) { await createItem(data); alert("Your item report was submitted successfully!"); navigate("/browse"); }
  return <section className="page-section"><p className="eyebrow">HELP YOUR COMMUNITY</p><h1 className="page-title">Report an item</h1><p className="page-intro">Share a few details so the right person can find their way back to it.</p><ItemForm onSubmit={submit}/></section>;
}
