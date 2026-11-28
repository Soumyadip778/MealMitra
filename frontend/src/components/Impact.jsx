import { useEffect, useState } from "react";
import api from "../api";
export default function Impact({ reload }) {
  const [d, setD] = useState(null);
  useEffect(() => { api.get("/impact").then((r) => setD(r.data)); }, [reload]);
  if (!d) return null;
  return (
    <div className="stats">
      <div><b>{d.mealsSaved}</b><small>meals saved</small></div>
      <div><b>₹{d.costSaved}</b><small>cost saved</small></div>
      <div><b>{d.co2eAvoided} kg</b><small>CO₂e avoided</small></div>
    </div>
  );
}
