import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useEffect, useState } from "react";
import { API_URL } from "../services/api";

function PrivateRoute({ children }) {
  const { user, setUser } = useUser();
  const token = localStorage.getItem("token");
  const [valid, setValid] = useState(null);

  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setValid(false);
        return;
      }
      try {
        const res = await fetch(`${API_URL}/auth/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!data.valid) {
          setUser(null);
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
        setValid(data.valid);
      } catch {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setValid(false);
      }
    };
    verifySession();
  }, [token, setUser]);

  if (valid === false || !user) {
    return <Navigate to="/login" replace />;
  }

  if (valid === null) {
    return <p>Verificando sesión...</p>;
  }

  return children;
}

export default PrivateRoute;