import { useEffect, useState } from "react";
import api from "../api";
import Shell from "../components/Shell";
import Impact from "../components/Impact";

export default function AdminDashboard() {
  const [ngos, setNgos] = useState([]);
  const load = () => api.get("/admin/ngos/pending").then((r) => setNgos(r.data.ngos));
  useEffect(() => { load(); }, []);
  const act = async (id, what) => { await api.patch(`/admin/ngos/${id}/${what}`); load(); };

  return (
    <Shell title="Admin">
      <Impact />
      <h3>NGOs awaiting verification</h3>
      {ngos.length === 0 && <p>No pending NGOs.</p>}
      {ngos.map((n) => (
        <div key={n._id} className="row">
          <div><b>{n.organization || n.name}</b><br /><small>{n.email} · FSSAI: {n.fssaiNo} · {n.area}</small></div>
          <button className="primary" onClick={() => act(n._id, "approve")}>Approve</button>
          <button onClick={() => act(n._id, "reject")}>Reject</button>
        </div>
      ))}
    </Shell>
  );
}
