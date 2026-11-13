import { useEffect, useState } from "react";
import { getProfile } from "../services/api";
import { useNavigate } from "react-router-dom";
import UsuarioView from "./UsuarioView";
import AdminView from "./AdminView";

const normalizeRoles = (roles = []) => roles.map((role) => String(role).toLowerCase());

function Dashboard() {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const profileResult = await getProfile();

      if (profileResult.success) {
        setUser(profileResult.usuario);
        setRoles(normalizeRoles(profileResult.roles));
      } else {
        setError(profileResult.error || "No se pudo cargar el perfil");
      }

      setLoading(false);
    };

    fetchProfile();
  }, []);

  if (loading) return <p>Cargando perfil...</p>;
  if (error) return <p>{error}</p>;
  if (!user) return <p>No hay usuario autenticado</p>;

  const canSeeAdmin = roles.includes("admin");
  const canSeeUser = roles.includes("usuario") || !roles.length;

  // 👇 Redirección directa según rol
  if (canSeeAdmin) {
    return <AdminView user={user} />;
  }

  if (canSeeUser) {
    return <UsuarioView user={user} />;
  }

  // Si no tiene rol válido
  return <p>Acceso no autorizado</p>;
}

export default Dashboard;
