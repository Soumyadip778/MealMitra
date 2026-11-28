import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import KitchenDashboard from "./pages/KitchenDashboard";
import NgoDashboard from "./pages/NgoDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function Guard({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <p style={{ padding: 24 }}>Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/kitchen" element={<Guard role="kitchen"><KitchenDashboard /></Guard>} />
      <Route path="/ngo" element={<Guard role="ngo"><NgoDashboard /></Guard>} />
      <Route path="/admin" element={<Guard role="admin"><AdminDashboard /></Guard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
