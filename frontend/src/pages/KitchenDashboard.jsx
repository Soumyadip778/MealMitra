import { useEffect, useState } from "react";
import api, { errMsgs } from "../api";
import Shell from "../components/Shell";
import Countdown from "../components/Countdown";
import Impact from "../components/Impact";
import ForecastCard from "../components/ForecastCard";
import MealLogForm from "../components/MealLogForm";

const nowLocal = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);

export default function KitchenDashboard() {
  const [batches, setBatches] = useState([]);
  const [err, setErr] = useState([]);
  const [logTick, setLogTick] = useState(0);
  const [f, setF] = useState({ dish: "", quantity: "", isVeg: "true", tempC: "", cookedAt: nowLocal() });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const load = () => api.get("/batches/mine").then((r) => setBatches(r.data.batches));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setErr([]);
    try {
      await api.post("/batches", { ...f, quantity: +f.quantity, tempC: +f.tempC, isVeg: f.isVeg === "true", cookedAt: new Date(f.cookedAt).toISOString() });
      setF({ ...f, dish: "", quantity: "" }); load();
    } catch (x) { setErr(errMsgs(x)); }
  };
  const cancel = async (id) => { await api.delete(`/batches/${id}`); load(); };

  return (
    <Shell title="Kitchen">
      <Impact reload={batches.length} />
      <h3>Forecast</h3>
      <ForecastCard reload={logTick} />
      <h3>Log today’s meals</h3>
      <MealLogForm onSaved={() => setLogTick((t) => t + 1)} />
      <h3>List surplus food</h3>
      <form className="panel grid" onSubmit={submit}>
        <input placeholder="Dish" value={f.dish} onChange={set("dish")} required />
        <input type="number" min="1" placeholder="Portions" value={f.quantity} onChange={set("quantity")} required />
        <select value={f.isVeg} onChange={set("isVeg")}><option value="true">Veg</option><option value="false">Non-veg</option></select>
        <input type="number" placeholder="Temp °C" value={f.tempC} onChange={set("tempC")} required />
        <input type="datetime-local" value={f.cookedAt} onChange={set("cookedAt")} required />
        <button className="primary">List surplus</button>
        {err.map((m) => <p key={m} className="err">{m}</p>)}
      </form>
      <h3>My listings</h3>
      {batches.length === 0 && <p>No listings yet.</p>}
      {batches.map((b) => (
        <div key={b._id} className="row">
          <div><b>{b.dish}</b> · {b.quantity} portions · {b.isVeg ? "Veg" : "Non-veg"}</div>
          <span className="tag">{b.status}</span>
          {b.status === "available" && <><Countdown until={b.safeUntil} /><button onClick={() => cancel(b._id)}>Cancel</button></>}
        </div>
      ))}
    </Shell>
  );
}
