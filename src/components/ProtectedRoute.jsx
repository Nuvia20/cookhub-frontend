import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useUser } from "../context/UserContext";

function getRolesFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return [];

  try {
    const payload = JSON.parse(atob(token.split(".")[1] || ""));
    return Array.isArray(payload.roles)
      ? payload.roles.map((role) => String(role).toLowerCase())
      : [];
  } catch {
    return [];
  }
}

function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, clearSession, ready } = useUser();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (ready && (!token || !user)) {
      clearSession();
    }
  }, [ready, token, user, clearSession]);

  if (!ready) {
    return null;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const roles = getRolesFromToken();
  if (requireAdmin && !roles.includes("admin")) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;
