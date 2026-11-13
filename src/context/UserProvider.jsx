import { useState, useEffect } from "react";
import { UserContext } from "./UserContext";
import { API_URL } from "../services/api";

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const clearSession = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const initializeSession = async () => {
      const token = localStorage.getItem("token");
      const userData = localStorage.getItem("user");

      if (!token || !userData || userData === "undefined") {
        clearSession();
        setReady(true);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok || !data.valid) {
          clearSession();
          setReady(true);
          return;
        }

        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error validando sesión:", error);
        clearSession();
      } finally {
        setReady(true);
      }
    };

    initializeSession();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, clearSession, ready }}>
      {children}
    </UserContext.Provider>
  );
}
