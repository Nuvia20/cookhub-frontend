import { useEffect, useState } from 'react';
import { createRecipe, getProfile, getRecipes } from '../services/api';
import '../styles/dashboard.css';
import logo from '../assets/logo.jpeg';
import { useNavigate } from 'react-router-dom';
import UsuarioView from './UsuarioView';
import AdminView from './AdminView';

const normalizeRoles = (roles = []) => roles.map((role) => String(role).toLowerCase());

function Dashboard() {
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingRecipe, setSavingRecipe] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);

      const [profileResult, recipesResult] = await Promise.all([getProfile(), getRecipes()]);

      if (profileResult.success) {
        setUser(profileResult.usuario);
        setRoles(normalizeRoles(profileResult.roles));
      } else {
        setError(profileResult.error || 'No se pudo cargar el perfil');
      }

      if (recipesResult.recipes) {
        setRecipes(recipesResult.recipes);
      }

      setLoading(false);
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleCreateRecipe = async (recipeData) => {
    setSavingRecipe(true);
    setError('');

    const result = await createRecipe(recipeData);

    setSavingRecipe(false);

    if (!result.recipe) {
      setError(result.error || 'No se pudo guardar la receta');
      return { success: false };
    }

    setRecipes((currentRecipes) => [result.recipe, ...currentRecipes]);
    return { success: true };
  };

  if (loading && !user) return <p className="dashboard-loading">Cargando perfil...</p>;

  const canSeeAdmin = roles.includes('admin');
  const canSeeUser = roles.includes('usuario') || !roles.length;

  return (
    <div className="dashboard-page">
      <div className="dashboard-shell">
        <header className="dashboard-topbar">
          <div className="brand-mark">
            <img src={logo} alt="Cookhub" />
            <div>
              <span>Cookhub</span>
              <strong>Panel de usuario</strong>
            </div>
          </div>

          <button className="ghost-button" onClick={handleLogout} type="button">
            Cerrar sesión
          </button>
        </header>

        {error ? <p className="dashboard-alert">{error}</p> : null}

        {user ? (
          <>
            <section className="dashboard-hero">
              <div className="hero-copy">
                <p className="eyebrow">Recetas, perfil y control</p>
                <h1>Bienvenido, {user.nombre}</h1>
                <p className="hero-text">
                  Un espacio suave y claro para crear recetas, revisar tu catálogo y editar tus datos personales.
                </p>

                <div className="hero-actions">
                  <a className="primary-button" href="#crear-receta">Crear receta</a>
                  <a className="secondary-button" href="#mis-recetas">Ver recetas</a>
                </div>

                <div className="stats-grid">
                  <article>
                    <strong>{recipes.length}</strong>
                    <span>Recetas</span>
                  </article>
                  <article>
                    <strong>{roles.length || 1}</strong>
                    <span>Roles</span>
                  </article>
                  <article>
                    <strong>{canSeeAdmin ? 'Admin' : 'Usuario'}</strong>
                    <span>Acceso</span>
                  </article>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-card hero-card-main">
                  <span className="card-label">Tu perfil</span>
                  <h3>{user.nombre}</h3>
                  <p>{user.email}</p>
                  <div className="profile-pills">
                    {roles.map((role) => (
                      <span key={role}>{role}</span>
                    ))}
                  </div>
                </div>

                <div className="hero-card hero-card-compact">
                  <span className="card-label">Estado</span>
                  <p>Listo para publicar nuevas recetas con imagen.</p>
                </div>
              </div>
            </section>

            {canSeeUser ? (
              <UsuarioView
                user={user}
                recipes={recipes}
                onCreateRecipe={handleCreateRecipe}
                savingRecipe={savingRecipe}
              />
            ) : null}

            {canSeeAdmin ? <AdminView user={user} /> : null}
          </>
        ) : null}
      </div>
    </div>
  );
}

export default Dashboard;