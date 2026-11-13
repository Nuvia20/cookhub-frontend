import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import RecipeDetail from "./pages/RecipeDetail";
import AdminView from "./pages/AdminView";
import ProtectedRoute from "./components/ProtectedRoute";
import CrearReceta from "./pages/CrearReceta";
import UsuarioView from "./pages/UsuarioView";
import { UserProvider } from "./context/UserProvider";
import EditarReceta from "./pages/EditarReceta";

function App() {
  return (
    <Router>
      <UserProvider>
        <Routes>
          {/* Redirección inicial */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas protegidas */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/perfil/:id"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recetas/crear"
            element={
              <ProtectedRoute>
                <CrearReceta />
              </ProtectedRoute>
            }
          />

          {/*  Vista de recetas de un usuario */}
          <Route
            path="/usuarios/:usuario_id/recetas"
            element={
              <ProtectedRoute>
                <UsuarioView />
              </ProtectedRoute>
            }
          />

          {/*  Detalle de una receta específica */}
          <Route
            path="/usuarios/:usuario_id/recetas/:receta_id"
            element={
              <ProtectedRoute>
                <RecipeDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recetas/:id/editar"
            element={
              <ProtectedRoute>
                <div className="empty-route">
                  Formulario de edición en preparación.
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminView />
              </ProtectedRoute>
            }
          />

          <Route
            path="/usuarios/:usuario_id/recetas/:receta_id/editar"
            element={
              <ProtectedRoute>
                <EditarReceta />
              </ProtectedRoute>
            }
          />
        </Routes>
      </UserProvider>
    </Router>
  );
}

export default App;
