import { useState } from "react";
import api, { errMsgs } from "../api";

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

export default function MealLogForm({ onSaved }) {
  const [f, setF] = useState({ date: today(), mealType: "lunch", prepared: "", consumed: "", eventTag: "" });
  const [err, setErr] = useState([]);
  const [ok, setOk] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr([]); setOk(false);
    try {
      await api.post("/meal-logs", { ...f, prepared: +f.prepared, consumed: +f.consumed });
      setF({ ...f, prepared: "", consumed: "" }); setOk(true); onSaved?.();
    } catch (x) { setErr(errMsgs(x)); }
  };

  return (
    <form className="panel grid" onSubmit={submit}>
      <input type="date" value={f.date} onChange={set("date")} required />
      <select value={f.mealType} onChange={set("mealType")}><option value="breakfast">Breakfast</option><option value="lunch">Lunch</option><option value="dinner">Dinner</option></select>
      <input type="number" min="0" placeholder="Meals prepared" value={f.prepared} onChange={set("prepared")} required />
      <input type="number" min="0" placeholder="Meals eaten" value={f.consumed} onChange={set("consumed")} required />
      <select value={f.eventTag} onChange={set("eventTag")}><option value="">No event</option><option value="exam">Exam day</option><option value="holiday">Holiday</option><option value="fest">Fest</option></select>
      <button className="primary">Save meal log</button>
      {ok && <p>Saved ✓</p>}
      {err.map((m) => <p key={m} className="err">{m}</p>)}
    </form>
  );
}
