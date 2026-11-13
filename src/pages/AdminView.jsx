function AdminView() {
  return (
    <div className="page-shell">
      <main className="content-shell">
        <section className="admin-shell">
          <aside className="admin-sidebar">
            <h2>COOKHUB</h2>
            <nav className="admin-nav" aria-label="Navegación administrativa">
              <a href="#">Dashboard</a>
              <a href="#">Usuarios</a>
              <a href="#">Recetas</a>
              <a href="#">Comentarios</a>
              <a href="#">Configuración</a>
              <a href="/login">Cerrar sesión</a>
            </nav>
          </aside>

          <div className="admin-main">
            <h3>Dashboard administrativo</h3>
            <div className="admin-metrics">
              <div className="metric-card">
                <span>Usuarios</span>
                <strong>0</strong>
              </div>
              <div className="metric-card">
                <span>Recetas</span>
                <strong>0</strong>
              </div>
              <div className="metric-card">
                <span>Usuarios activos</span>
                <strong>0</strong>
              </div>
            </div>

            <div className="status-message">
              FUNCIONALIDAD BLOQUEADA
              <br />
              Frontend requerido: panel administrativo real.<br />
              Endpoint necesario: GET/POST/PUT/DELETE admin real si el backend lo expone.<br />
              Motivo: el backend actual no incluye rutas administrativas definidas para usuarios, recetas o comentarios.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminView;
