import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
export default function Shell({ title, children }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="app">
      <header className="bar">
        <b>🥗 MealMitra</b>
        <span>{title} · {user.organization || user.name}</span>
        <button onClick={() => { logout(); nav("/"); }}>Logout</button>
      </header>
      <main>{children}</main>
    </div>
  );
}
