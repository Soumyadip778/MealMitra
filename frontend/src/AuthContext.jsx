import { createContext, useContext, useEffect, useState } from "react";
import api from "./api";
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem("token"));
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    api.get("/auth/me").then((r) => setUser(r.data.user)).catch(() => localStorage.removeItem("token")).finally(() => setLoading(false));
  }, []);
  const save = (d) => { localStorage.setItem("token", d.token); setUser(d.user); return d.user; };
  const login = async (email, password) => save((await api.post("/auth/login", { email, password })).data);
  const register = async (form) => save((await api.post("/auth/register", form)).data);
  const logout = () => { localStorage.removeItem("token"); setUser(null); };
  const refresh = async () => setUser((await api.get("/auth/me")).data.user);
  return <Ctx.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</Ctx.Provider>;
}
