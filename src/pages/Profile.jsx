import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ConfirmDialog from "../components/ConfirmDialog";
import FeedbackToast from "../components/FeedbackToast";
import { API_URL, assetUrl, getUserProfile, updateUserProfile } from "../services/api";
import { useUser } from "../context/UserContext";



const PageShell = styled.div`
  background: linear-gradient(180deg, #fffaf7 0%, #fff4f6 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Quicksand", sans-serif;
`;

const ContentShell = styled.main`
  flex: 1;
  padding: 3rem 2rem 4rem;
`;

const ProfileCard = styled.section`
  background: #fff;
  border-radius: 28px;
  box-shadow: 0 16px 36px rgba(217, 79, 112, 0.12);
  border: 1px solid #f6dfe7;
  padding: 3rem 2rem;
  max-width: 880px;
  margin: 2rem auto 0;
  text-align: center;
`;

const AvatarFrame = styled.div`
  width: 170px;
  height: 170px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f9dfe7, #f6b8c8);
  color: #7a4657;
  font-family: "Great Vibes", cursive;
  font-size: 4rem;
  margin: 0 auto 1.4rem;
  box-shadow: 0 12px 26px rgba(217, 79, 112, 0.15);
  overflow: hidden;
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
`;

const Name = styled.h2`
  margin: 0;
  color: #d94f70;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-family: "Great Vibes", cursive;
`;

const Email = styled.p`
  margin: 0.7rem 0 0;
  color: #5d4d52;
  font-size: 1.05rem;
`;

const ProfileActions = styled.div`
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;

  button {
    background-color: #d94f70;
    color: #fff;
    border: none;
    padding: 0.85rem 1.25rem;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 700;
    transition: transform 0.2s ease, opacity 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      opacity: 0.98;
    }
  }
`;

const SecondaryButton = styled.button`
  background: #f8e3ea !important;
  color: #7a4657 !important;
`;

const EditForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.9rem 1rem;
    border: 1px solid #f5d9e3;
    border-radius: 12px;
    font-size: 1rem;
  }

  button {
    background-color: #d94f70;
    color: #fff;
    border: none;
    padding: 0.9rem 1rem;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 700;
  }
`;

function Profile() {
  const { id } = useParams();
  const { user, setUser } = useUser();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ nombre: "", foto_perfil: null });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
  const init = async () => {
    // 1. Verificar sesión
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
      return;
    }

    const res = await fetch(`${API_URL}/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    if (!data.valid) {
      setUser(null);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
      return;
    }

    // 2. Cargar perfil
    setLoading(true);
    const profileResult = await getUserProfile(id);

    if (profileResult.success && profileResult.perfil) {
      setProfile(profileResult.perfil);
      setFormData({ nombre: profileResult.perfil.nombre, foto_perfil: null });
    } else {
      setError(profileResult.error || "No se pudo cargar el perfil.");
    }

    setLoading(false);
  };

  init();
}, [id, navigate]);



  const handleChange = (e) => {
    setFormData({ ...formData, nombre: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, foto_perfil: e.target.files[0] });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const result = await updateUserProfile(id, formData);
    if (result.success) {
      setProfile((prev) => ({
        ...prev,
        nombre: formData.nombre,
        foto_perfil: result.foto_perfil || prev.foto_perfil,
      }));
      setMessageType("success");
      setMessage("Perfil actualizado correctamente 🎉");
      setEditing(false);
    } else {
      setMessageType("error");
      setMessage(result.error || "Error al actualizar perfil");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <PageShell>
        <Header />
        <ContentShell>
          <p>Cargando perfil...</p>
        </ContentShell>
        <Footer />
      </PageShell>
    );
  }

  if (error || !profile) {
    return (
      <PageShell>
        <Header />
        <ContentShell>
          <p className="status-message error">
            {error || "Perfil no encontrado."}
          </p>
        </ContentShell>
        <Footer />
      </PageShell>
    );
  }

  const initials = (profile.nombre || "U").slice(0, 1).toUpperCase();

  return (
    <PageShell>
      <Header />
      <ContentShell>
        <ProfileCard>
          <AvatarFrame>
            {profile.foto_perfil ? (
              <AvatarImage
                src={assetUrl(profile.foto_perfil)}
                alt={profile.nombre}
              />
            ) : (
              initials
            )}
          </AvatarFrame>

          <Name>{profile.nombre}</Name>
          <Email>{profile.email}</Email>

          <ProfileActions>
            <button onClick={() => setEditing(!editing)}>
              {editing ? "Cancelar" : "Editar perfil"}
            </button>
          </ProfileActions>

          {editing && (
            <EditForm onSubmit={handleUpdate}>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Nombre"
              />
              <input
                type="file"
                name="foto_perfil"
                onChange={handleFileChange}
              />
              <button type="submit">Guardar cambios</button>
            </EditForm>
          )}

          <ConfirmDialog
            open={showLogoutModal}
            title="Cerrar sesión"
            message="¿Deseas cerrar tu sesión ahora?"
            confirmText="Sí, cerrar sesión"
            cancelText="Cancelar"
            onConfirm={handleLogout}
            onCancel={() => setShowLogoutModal(false)}
          />

          <FeedbackToast
            open={Boolean(message)}
            message={message}
            type={messageType}
            onClose={() => setMessage("")}
          />
        </ProfileCard>
      </ContentShell>
      <Footer />
    </PageShell>
  );
}

export default Profile;
