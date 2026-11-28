import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { errMsgs } from "../api";

export default function Login() {
  const [params] = useSearchParams();
  const [signup, setSignup] = useState(params.get("signup") === "1");
  const [f, setF] = useState({ name: "", email: "", password: "", role: "kitchen", organization: "", area: "", fssaiNo: "" });
  const [err, setErr] = useState([]);
  const { login, register } = useAuth();
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr([]);
    try {
      const u = signup ? await register(f) : await login(f.email, f.password);
      nav(`/${u.role}`);
    } catch (x) { setErr(errMsgs(x)); }
  };

  return (
    <div className="app narrow">
      <Link to="/">← Home</Link>
      <h2>{signup ? "Create your account" : "Welcome back"}</h2>
      <form className="panel col" onSubmit={submit}>
        {signup && <>
          <select value={f.role} onChange={set("role")}><option value="kitchen">Kitchen</option><option value="ngo">NGO / Food bank</option></select>
          <input placeholder="Your name" value={f.name} onChange={set("name")} required />
          <input placeholder="Organization" value={f.organization} onChange={set("organization")} />
          <input placeholder="Area / address" value={f.area} onChange={set("area")} />
          {f.role === "ngo" && <input placeholder="FSSAI registration number" value={f.fssaiNo} onChange={set("fssaiNo")} required />}
        </>}
        <input type="email" placeholder="Email" value={f.email} onChange={set("email")} required />
        <input type="password" placeholder="Password" value={f.password} onChange={set("password")} required minLength={6} />
        {err.map((m) => <p key={m} className="err">{m}</p>)}
        <button className="primary">{signup ? "Sign up" : "Log in"}</button>
        <a href="#" onClick={(e) => { e.preventDefault(); setSignup(!signup); }}>{signup ? "Have an account? Log in" : "New here? Sign up"}</a>
      </form>
    </div>
  );
}
