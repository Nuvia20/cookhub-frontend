import { useEffect, useState } from 'react';
import { getProfile } from '../services/api';
import '../styles/register.css';
import logo from '../assets/logo.jpeg';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const result = await getProfile();
      if (result.success) {
        setUser(result.usuario);
        setRoles(result.roles);
      } else {
        setError(result.error);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await fetch('http://localhost:4000/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });

    // limpiar token y redirigir
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (error) return <p>{error}</p>;
  if (!user) return <p>Cargando perfil...</p>;

  return (
    <div className="register-container">
      <div className="register-card">
        <img src={logo} alt="Logo" className="logo" />
        <h2>Bienvenido {user.nombre} 🎀</h2>
        <p><strong>Email:</strong> {user.email}</p>

        {roles.includes('Usuario') && (
          <div>
            <h3>Vista Usuario 🍩</h3>
            <p>Puedes ver y comentar recetas.</p>
          </div>
        )}

        {roles.includes('Editor') && (
          <div>
            <h3>Vista Editor 🍪</h3>
            <p>Puedes crear y modificar recetas.</p>
          </div>
        )}

        {(roles.includes('Administrador') || roles.includes('admin')) && (
          <div>
            <h3>Vista Admin 🎂</h3>
            <p>Acceso total al sistema.</p>
          </div>
        )}

        {roles.includes('SuperAdmin') && (
          <div>
            <h3>Vista Super Admin 🍰</h3>
            <p>Puedes asignar roles y gestionar todo el sistema.</p>
          </div>
        )}

         <button className="button" onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </div>
  );
}

export default Dashboard;
