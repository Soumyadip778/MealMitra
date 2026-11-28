import "../styles/landing.css";

// All copy below comes from the MealMitra deck (Code Alchemist, HackNation).
const NAV = [
  ["Home", "#home"],
  ["How it Works", "#how"],
  ["Our Mission", "#mission"],
  ["Impact", "#impact"],
  ["For Kitchens", "#kitchens"],
  ["For NGOs", "#ngos"],
];

const STATS = [
  { icon: "🍽️", big: "733M", label: "people faced hunger in 2025" },
  { icon: "♻️", big: "1/3", label: "of food is lost or wasted" },
  { icon: "🌿", big: "8–10%", label: "of global greenhouse emissions" },
];

const STEPS = [
  { n: 1, icon: "🧑‍🍳", title: "Log", text: "Record meals cooked and eaten." },
  { n: 2, icon: "📈", title: "Predict", text: "Weekday average with an event tweak." },
  { n: 3, icon: "🍱", title: "List", text: "Add quantity, cook time and storage." },
  { n: 4, icon: "🤝", title: "Claim", text: "Verified NGOs pick it up." },
];

const PROBLEMS = [
  "Over-cooking by guesswork, with no demand data",
  "Surplus is binned within hours",
  "Hungry people nearby never get that food",
];

const UNIQUE = [
  { icon: "🔁", title: "Forecast + rescue, one loop", text: "We predict surplus first, then rescue what is left." },
  { icon: "⏱️", title: "Auto 4-hour safety lock", text: "Every listing carries a safe-to-collect countdown." },
  { icon: "✅", title: "Verified-NGO claiming", text: "Only approved NGOs can claim, so every meal is traceable." },
  { icon: "📊", title: "Food · money · CO₂ dashboard", text: "See meals saved, cost saved and carbon avoided." },
];

const METRICS = [
  { title: "Meals saved", formula: "kg avoided ÷ kg per meal" },
  { title: "Cost saved", formula: "meals × cost per meal" },
  { title: "CO₂e avoided", formula: "kg saved × emission factor" },
];

const FUTURE = [
  "More campuses, hotels & event catering",
  "IoT temperature sensors",
  "Multilingual interface",
  "Link to FSSAI Save Food Share Food",
];

export default function Landing() {
  return (
    <div className="mm">
      {/* NAVBAR */}
      <header className="mm-nav">
        <a href="#home" className="mm-logo">
          <span className="mm-logo-mark">🥗</span> MealMitra
        </a>
        <nav className="mm-links">
          {NAV.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <div className="mm-nav-actions">
          <a href="/login" className="mm-btn mm-btn-light">Login</a>
          <a href="/ngo" className="mm-btn mm-btn-dark">Explore Meals →</a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="mm-hero">
        <div className="mm-hero-text">
          <h1>
            Predict surplus.
            <em> before it exists.</em>
          </h1>
          <p>
            MealMitra connects kitchens with people who can use surplus food. Predict demand,
            manage leftovers and help good food reach those in need.
          </p>
          <a href="/login?signup=1" className="mm-btn mm-btn-lime">Get Started →</a>
        </div>
        <div className="mm-pill">🌿 A greener tomorrow, one meal at a time.</div>
      </section>

      {/* STATS BAR */}
      <section className="mm-stats">
        {STATS.map((s) => (
          <div key={s.big} className="mm-stat">
            <span className="mm-stat-icon">{s.icon}</span>
            <div>
              <strong>{s.big}</strong>
              <small>{s.label}</small>
            </div>
          </div>
        ))}
        <div className="mm-stat mm-stat-tag">Let’s change this together.</div>
      </section>
      <p className="mm-sources">Sources: FAO; UNEP Food Waste Index 2024; SOFI 2026</p>

      {/* HOW IT WORKS */}
      <section id="how" className="mm-how">
        <div className="mm-how-title">
          <span className="mm-eyebrow">HOW IT WORKS</span>
          <h2>From surplus to smiles.</h2>
          <p>Cook right. Waste less. Feed more.</p>
          <a href="#mission" className="mm-btn mm-btn-dark">Learn More →</a>
        </div>
        <div className="mm-steps">
          {STEPS.map((s, i) => (
            <div key={s.n} className="mm-step-wrap">
              <div className="mm-step">
                <span className="mm-badge">{s.n}</span>
                <div className="mm-step-img" style={{ backgroundImage: `url(/images/step-${s.n}.jpg)` }}>
                  <span>{s.icon}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              {i < STEPS.length - 1 && <span className="mm-arrow">→</span>}
            </div>
          ))}
        </div>
      </section>

      {/* MISSION: PROBLEM + WHAT MAKES IT UNIQUE */}
      <section id="mission" className="mm-section">
        <span className="mm-eyebrow">OUR MISSION</span>
        <h2>Food is cooked in excess and wasted while people nearby go hungry.</h2>
        <ul className="mm-problems">
          {PROBLEMS.map((p) => (<li key={p}>{p}</li>))}
        </ul>
        <h3 className="mm-sub">What makes MealMitra unique</h3>
        <div className="mm-grid4">
          {UNIQUE.map((u) => (
            <div key={u.title} className="mm-card">
              <span className="mm-card-icon">{u.icon}</span>
              <h4>{u.title}</h4>
              <p>{u.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOR KITCHENS / FOR NGOS */}
      <section className="mm-section mm-audience">
        <div id="kitchens" className="mm-aud-card">
          <span className="mm-eyebrow">FOR KITCHENS</span>
          <h3>Campus messes, canteens, hostels and hospitality kitchens</h3>
          <ul>
            <li>One-tap leftover entry</li>
            <li>Simple, explainable demand forecast</li>
            <li>Lower food cost, less waste</li>
          </ul>
          <a href="/login?signup=1" className="mm-btn mm-btn-dark">Register your kitchen →</a>
        </div>
        <div id="ngos" className="mm-aud-card">
          <span className="mm-eyebrow">FOR NGOs</span>
          <h3>NGOs, food banks and recipient communities</h3>
          <ul>
            <li>Verified-NGO claiming with admin approval</li>
            <li>Safe-to-collect countdown on every listing</li>
            <li>Safer, traceable redistribution</li>
          </ul>
          <a href="/login?signup=1" className="mm-btn mm-btn-dark">Register your NGO →</a>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" className="mm-section">
        <span className="mm-eyebrow">IMPACT</span>
        <h2>Less waste, lower cost, and safer food for the people who need it.</h2>
        <div className="mm-grid3">
          {METRICS.map((m) => (
            <div key={m.title} className="mm-card mm-metric">
              <h4>{m.title}</h4>
              <code>{m.formula}</code>
            </div>
          ))}
        </div>
        <h3 className="mm-sub">Where we go next</h3>
        <div className="mm-chips">
          {FUTURE.map((f) => (<span key={f}>{f}</span>))}
        </div>
      </section>

      {/* CLOSING BANNER */}
      <section className="mm-closing">
        <div>
          <h2>Good food.<br />Greener tomorrow.</h2>
          <p>We don’t just redistribute leftover food. We predict it, so it never goes unplanned.</p>
        </div>
        <span className="mm-globe">🌍</span>
      </section>

      {/* FOOTER */}
      <footer className="mm-footer">
        <div>
          <strong>MealMitra</strong> · Team Code Alchemist · HackNation
          <br />
          Sustainability &amp; Social Impact
        </div>
        <div className="mm-team">
          Soumyadip Maity · Abhinaba Mishra · Aastha Dewangan · Annway Bidya Bhusan · Md. Kamran Khan
        </div>
      </footer>
    </div>
  );
}
