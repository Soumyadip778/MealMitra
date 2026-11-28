import { useEffect, useState } from "react";
export default function Countdown({ until }) {
  const [ms, setMs] = useState(new Date(until) - Date.now());
  useEffect(() => { const t = setInterval(() => setMs(new Date(until) - Date.now()), 1000); return () => clearInterval(t); }, [until]);
  if (ms <= 0) return <span className="tag red">Expired</span>;
  const p = (n) => String(n).padStart(2, "0");
  const s = Math.floor(ms / 1000);
  return <span className={`tag ${ms < 36e5 ? "amber" : "green"}`}>⏱ {p(Math.floor(s / 3600))}:{p(Math.floor((s % 3600) / 60))}:{p(s % 60)}</span>;
}
