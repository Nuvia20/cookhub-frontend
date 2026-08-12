// src/pages/AdminView.jsx
function AdminView({ user }) {
  return (
    <div className="admin-view">
      <h3>Vista Admin 🎂</h3>
      <p>Bienvenido {user.nombre}</p>
      <p>Gestiona usuarios y recetas.</p>
      {/* Aquí luego metes panel de administración */}
    </div>
  );
}

export default AdminView;
