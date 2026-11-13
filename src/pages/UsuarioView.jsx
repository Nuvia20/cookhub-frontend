import { useEffect, useState } from "react";
import { assetUrl, getRecipesByCategory, getUserRecipes, getUserProfile } from "../services/api";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styled from "styled-components";
import { useUser } from "../context/UserContext";

const Container = styled.div`
  background: linear-gradient(180deg, #fffaf7 0%, #fff5f7 100%);
  font-family: "Quicksand", sans-serif;
  color: #333;
  min-height: 100vh;
`;

const HeroSection = styled.section`
  width: 100%;
  background: linear-gradient(rgba(255, 245, 247, 0.75), rgba(255, 245, 247, 0.75)),
    url("/assets/hero-bakery.jpg") center/cover no-repeat;
  padding: 6rem 2rem 4rem;
  text-align: center;
  color: #333;
`;

const HeroContent = styled.div`
  max-width: 860px;
  margin: 0 auto;
  padding: 1rem;
`;

const Title = styled.h1`
  font-family: "Great Vibes", cursive;
  font-size: clamp(2.6rem, 5vw, 4rem);
  color: #d94f70;
  margin-bottom: 1rem;
  line-height: 1.1;
`;

const Subtitle = styled.p`
  font-size: 1.15rem;
  color: #5a4a4f;
  margin: 0 auto;
  max-width: 620px;
  line-height: 1.6;
`;

const RecipesSection = styled.section`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 2rem 4rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    padding: 2rem 1rem 3rem;
  }
`;

const RecipeCard = styled.div`
  background-color: #fff;
  border: 1px solid #f5d9e3;
  border-radius: 22px;
  box-shadow: 0 10px 24px rgba(217, 79, 112, 0.08);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 28px rgba(217, 79, 112, 0.18);
  }
`;

const RecipeImageWrap = styled.div`
  position: relative;
  overflow: hidden;
`;

const RecipeImage = styled.img`
  width: 100%;
  height: 230px;
  object-fit: cover;
  display: block;
  background: #fdf2f5;
  transition: transform 0.35s ease;

  ${RecipeCard}:hover & {
    transform: scale(1.04);
  }
`;

const ViewButton = styled.button`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: rgba(217, 79, 112, 0.92);
  color: white;
  border: none;
  border-radius: 999px;
  padding: 0.6rem 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 20px rgba(217, 79, 112, 0.2);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const RecipeInfo = styled.div`
  padding: 1.2rem 1rem 1.4rem;
  text-align: left;
`;

const RecipeTitle = styled.h3`
  margin: 0 0 0.5rem;
  color: #3b2d34;
  font-size: 1.28rem;
  line-height: 1.4;
`;

const RecipeMeta = styled.p`
  margin: 0;
  color: #d94f70;
  font-weight: 700;
  font-size: 0.96rem;
`;

const LogoutButton = styled.button`
  background-color: #d94f70;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  margin: 2rem auto;
  display: block;
  transition:
    background-color 0.3s ease,
    transform 0.1s ease;

  &:hover {
    background-color: #c43e61;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const UserAvatar = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 1rem auto;
  display: block;
  border: 4px solid #fff;
  box-shadow: 0 4px 12px rgba(255, 182, 193, 0.4);
`;

function UsuarioView({ user }) {
  const { usuario_id } = useParams();
  const location = useLocation();
  const { user: contextUser } = useUser();
  const activeUser = user || contextUser;
  const ownerId = Number(activeUser?.id || usuario_id || 0);

  const [recipes, setRecipes] = useState([]);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const categoryId = params.get("categoria");
  const categoryName = params.get("categoria_nombre");

  useEffect(() => {
    const fetchData = async () => {
      if (!ownerId) return;

      if (categoryId) {
        const byCategory = await getRecipesByCategory(categoryId);
        if (byCategory.success) {
          const ownRecipes = byCategory.recetas.filter(
            (receta) => Number(receta.usuario_id) === ownerId,
          );
          setRecipes(ownRecipes);
        } else {
          setRecipes([]);
        }
      } else {
        const result = await getUserRecipes(ownerId);
        if (result.success) setRecipes(result.recetas);
      }

      const profileResult = await getUserProfile(ownerId);
      if (profileResult.success) setProfile(profileResult.perfil);
    };
    fetchData();
  }, [ownerId, categoryId]);

  return (
    <Container>
      {/* 👇 Aquí pasamos el user al Header */}
      <Header user={user} />

      <HeroSection>
        <HeroContent>
          {profile?.foto_perfil ? (
            <UserAvatar
              src={assetUrl(profile.foto_perfil)}
              alt={profile.nombre}
            />
          ) : (
            <UserAvatar src="https://via.placeholder.com/120" alt="Avatar" />
          )}
          <Title>Recetario de {activeUser?.nombre || profile?.nombre || "Usuario"} 🍰</Title>
          <Subtitle>
            {categoryName
              ? `Mostrando recetas de la categoría: ${categoryName}.`
              : "Descubre tus recetas y comparte tu pasión por la cocina."}
          </Subtitle>
        </HeroContent>
      </HeroSection>

      <RecipesSection>
        {recipes.length > 0 ? (
          recipes.map((receta) => (
            <RecipeCard
              key={receta.id}
              onClick={() =>
                navigate(`/usuarios/${receta.usuario_id || ownerId}/recetas/${receta.id}`)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  navigate(`/usuarios/${receta.usuario_id || ownerId}/recetas/${receta.id}`);
                }
              }}
            >
              <RecipeImageWrap>
                <RecipeImage
                  src={
                    receta.imagen_url
                      ? assetUrl(receta.imagen_url)
                      : "https://via.placeholder.com/220x150?text=Sin+Imagen"
                  }
                  alt={receta.titulo}
                />
                <ViewButton
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate(`/usuarios/${receta.usuario_id || ownerId}/recetas/${receta.id}`);
                  }}
                >
                  Ver receta
                </ViewButton>
              </RecipeImageWrap>
              <RecipeInfo>
                <RecipeTitle>{receta.titulo}</RecipeTitle>
                <RecipeMeta>⏱ {receta.tiempo_preparacion} min</RecipeMeta>
              </RecipeInfo>
            </RecipeCard>
          ))
        ) : (
          <p style={{ textAlign: "center" }}>
            {categoryName
              ? "No hay recetas en esta categoría para este usuario 🍳"
              : "Aún no has publicado recetas 🍳"}
          </p>
        )}
      </RecipesSection>

      <Footer />
    </Container>
  );
}
export default UsuarioView;
