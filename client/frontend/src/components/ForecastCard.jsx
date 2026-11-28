import { useEffect, useState } from "react";
import api from "../api";

export default function ForecastCard({ reload }) {
  const [mealType, setMealType] = useState("lunch");
  const [eventTag, setEventTag] = useState("");
  const [d, setD] = useState(null);

  useEffect(() => {
    api.get("/forecast", { params: { mealType, eventTag: eventTag || undefined } }).then((r) => setD(r.data));
  }, [mealType, eventTag, reload]);

  const h = d?.history || [];
  const max = Math.max(1, ...h.map((x) => x.prepared));

  return (
    <div className="panel forecast">
      <div className="fc-head">
        <b>📈 Tomorrow’s forecast</b>
        <span>
          <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
            <option value="breakfast">Breakfast</option><option value="lunch">Lunch</option><option value="dinner">Dinner</option>
          </select>{" "}
          <select value={eventTag} onChange={(e) => setEventTag(e.target.value)}>
            <option value="">No event</option><option value="exam">Exam day</option><option value="holiday">Holiday</option><option value="fest">Fest</option>
          </select>
        </span>
      </div>
      {!d ? <p>Loading…</p> : !d.enough ? (
        <p>Log a few past meals below to see a forecast for this meal.</p>
      ) : (
        <>
          <div className="stats">
            <div><b>{d.expected}</b><small>meals expected ({d.weekday})</small></div>
            <div><b>~{d.likelySurplus}</b><small>likely surplus if cooked as usual</small></div>
            <div><b>{d.recommendedPrep}</b><small>recommended to cook</small></div>
          </div>
          <svg viewBox="0 0 320 110" className="fc-chart" role="img" aria-label="Prepared vs consumed, recent meals">
            {h.map((x, i) => {
              const w = 320 / h.length, bw = w * 0.32, ph = (x.prepared / max) * 90, ch = (x.consumed / max) * 90;
              return (
                <g key={i}>
                  <rect x={i * w + w * 0.12} y={100 - ph} width={bw} height={ph} fill="#b9dcc0" />
                  <rect x={i * w + w * 0.12 + bw + 2} y={100 - ch} width={bw} height={ch} fill="#14452f" />
                  <text x={i * w + w / 2} y={109} fontSize="8" textAnchor="middle" fill="#55645a">{new Date(x.date).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })}</text>
                </g>
              );
            })}
          </svg>
          <small>Light = prepared · Dark = eaten. {d.method}. {d.accuracy != null && <>Backtest accuracy {d.accuracy}% on {d.backtestSamples} past meals (synthetic demo data).</>}</small>
        </>
      )}
    </div>
  );
}
