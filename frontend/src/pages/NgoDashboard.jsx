import { useEffect, useState } from "react";
import api, { errMsgs } from "../api";
import { useAuth } from "../AuthContext";
import Shell from "../components/Shell";
import Countdown from "../components/Countdown";
import Impact from "../components/Impact";

export default function NgoDashboard() {
  const { user, refresh } = useAuth();
  const [batches, setBatches] = useState([]);
  const [claims, setClaims] = useState([]);
  const [msg, setMsg] = useState("");
  const load = () => {
    api.get("/batches").then((r) => setBatches(r.data.batches));
    api.get("/claims/mine").then((r) => setClaims(r.data.claims));
  };
  useEffect(() => { load(); }, []);

  const claim = async (id) => {
    setMsg("");
    try { await api.post(`/claims/${id}`); } catch (x) { setMsg(errMsgs(x)[0]); }
    load();
  };
  const pickedUp = async (id) => { await api.patch(`/claims/${id}/picked-up`); load(); };

  return (
    <Shell title="NGO">
      {!user.approved && (
        <div className="panel warn">Your NGO is awaiting admin verification. You can browse listings but not claim yet.
          <button onClick={refresh}>Check status</button></div>
      )}
      <Impact reload={claims.length} />
      <h3>Available surplus</h3>
      {msg && <p className="err">{msg}</p>}
      {batches.length === 0 && <p>Nothing available right now.</p>}
      {batches.map((b) => (
        <div key={b._id} className="row">
          <div><b>{b.dish}</b> · {b.quantity} portions · {b.isVeg ? "Veg" : "Non-veg"}<br /><small>{b.kitchen?.organization} · {b.pickupArea}</small></div>
          <Countdown until={b.safeUntil} />
          <button className="primary" disabled={!user.approved} onClick={() => claim(b._id)}>Claim</button>
        </div>
      ))}
      <h3>My claims</h3>
      {claims.map((c) => (
        <div key={c._id} className="row">
          <div><b>{c.record.item}</b> · {c.record.quantityDonated} portions</div>
          <span className="tag">{c.status}</span>
          {c.status === "claimed" && <button onClick={() => pickedUp(c._id)}>Mark picked up</button>}
        </div>
      ))}
    </Shell>
  );
}
