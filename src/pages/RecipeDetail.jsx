import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ConfirmDialog from "../components/ConfirmDialog";
import { assetUrl, getRecipeById, deleteRecipe } from "../services/api";

const PageShell = styled.div`
  background: linear-gradient(180deg, #fffaf7 0%, #fff5f7 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Quicksand", sans-serif;
`;

const ContentShell = styled.main`
  flex: 1;
  padding: 3rem 2rem 4rem;
`;

const RecipeDetailCard = styled.article`
  max-width: 1100px;
  margin: 0 auto;
  background: #fff;
  border-radius: 28px;
  box-shadow: 0 16px 36px rgba(217, 79, 112, 0.12);
  overflow: hidden;
  border: 1px solid #f6dfe7;
`;

const HeroImage = styled.div`
  width: 100%;
  height: 420px;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Content = styled.div`
  padding: 2.5rem 2rem 3rem;
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin: 1rem 0 1.5rem;
`;

const MetaPill = styled.span`
  background: #fff1f4;
  color: #d94f70;
  border: 1px solid #f7c9d6;
  border-radius: 999px;
  padding: 0.55rem 1rem;
  font-weight: 700;
  font-size: 0.95rem;
`;

const Title = styled.h1`
  font-family: "Great Vibes", cursive;
  font-size: clamp(2.6rem, 5vw, 4rem);
  color: #d94f70;
  margin: 0;
  line-height: 1.1;
`;

const Description = styled.p`
  font-size: 1.08rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 2rem;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ActionButton = styled.button`
  border: none;
  border-radius: 12px;
  padding: 0.85rem 1.3rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

const BackButton = styled(ActionButton)`
  background: #f8e3ea;
  color: #8a3d50;
  box-shadow: 0 8px 18px rgba(217, 79, 112, 0.08);
`;

const DeleteButton = styled(ActionButton)`
  background: #d94f70;
  color: white;
  box-shadow: 0 12px 22px rgba(217, 79, 112, 0.18);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.section`
  background: #fff8fa;
  border: 1px solid #f5d9e3;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
`;

const PanelTitle = styled.h3`
  color: #d94f70;
  margin: 0 0 1rem;
  font-size: 1.5rem;
`;

const List = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: #4f4f4f;
  line-height: 1.8;
`;

const OrderedList = styled.ol`
  margin: 0;
  padding-left: 1.25rem;
  color: #4f4f4f;
  line-height: 1.8;
`;

const StatusMessage = styled.p`
  text-align: center;
  font-size: 1.1rem;
  color: #555;
  padding: 2rem;
`;

function RecipeDetail() {
  const { usuario_id, receta_id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      const data = await getRecipeById(usuario_id, receta_id); // ahora usa ambos
      if (data.success) {
        setRecipe(data.receta);
      } else {
        setError(data.error || "No se pudo cargar la receta.");
      }
      setLoading(false);
    };
    fetchRecipe();
  }, [usuario_id, receta_id]);

  const handleDelete = async () => {
    const result = await deleteRecipe(usuario_id, receta_id); //  también usa ambos
    setShowDeleteModal(false);
    if (result.success) {
      navigate(`/usuarios/${usuario_id}/recetas`);
    } else {
      setError(result.error || "No se pudo eliminar la receta.");
    }
  };

  if (loading) {
    return (
      <PageShell>
        <Header />
        <ContentShell>
          <StatusMessage>Cargando receta...</StatusMessage>
        </ContentShell>
        <Footer />
      </PageShell>
    );
  }

  if (error || !recipe) {
    return (
      <PageShell>
        <Header />
        <ContentShell>
          <StatusMessage>{error || "Receta no encontrada."}</StatusMessage>
        </ContentShell>
        <Footer />
      </PageShell>
    );
  }

  const ingredients = Array.isArray(recipe.ingredientes)
    ? recipe.ingredientes
    : [];
  const steps = Array.isArray(recipe.pasos) ? recipe.pasos : [];
  const image =
    recipe.imagen_url || "https://via.placeholder.com/900x420?text=Sin+Imagen";

  return (
    <PageShell>
      <Header />
      <ContentShell>
        <RecipeDetailCard>
          <HeroImage>
            <img src={assetUrl(image)} alt={recipe.titulo} />
          </HeroImage>

          <Content>
            <Title>{recipe.titulo}</Title>

            <MetaRow>
              <MetaPill>⏱ {recipe.tiempo_preparacion} min</MetaPill>
              <MetaPill>👤 {recipe.usuario_nombre}</MetaPill>
              <MetaPill> { recipe.categoria }</MetaPill>
            </MetaRow>

            <Description>{recipe.descripcion}</Description>

            <ActionRow>
              <BackButton
                type="button"
                onClick={() =>
                  navigate(
                    `/usuarios/${usuario_id}/recetas/${receta_id}/editar`,
                  )
                }
              >
                 Editar receta
              </BackButton>
              <DeleteButton type="button" onClick={() => setShowDeleteModal(true)}>
                Eliminar receta
              </DeleteButton>
            </ActionRow>

            <ConfirmDialog
              open={showDeleteModal}
              title="Eliminar receta"
              message="¿Estás seguro de que deseas eliminar esta receta? Esta acción no se puede deshacer."
              confirmText="Sí, eliminar"
              cancelText="Cancelar"
              onConfirm={handleDelete}
              onCancel={() => setShowDeleteModal(false)}
            />

            <Grid>
              <Panel>
                <PanelTitle>Ingredientes</PanelTitle>
                <List>
                  {ingredients.length > 0 ? (
                    ingredients.map((item, index) => (
                      <li key={index}>
                        {item.cantidad ? `${item.cantidad} - ` : ""}
                        {item.nombre}
                      </li>
                    ))
                  ) : (
                    <li>No hay ingredientes registrados.</li>
                  )}
                </List>
              </Panel>

              <Panel>
                <PanelTitle>Pasos</PanelTitle>
                <OrderedList>
                  {steps.length > 0 ? (
                    steps.map((item, index) => (
                      <li key={index}>{item.descripcion}</li>
                    ))
                  ) : (
                    <li>No hay pasos registrados.</li>
                  )}
                </OrderedList>
              </Panel>
            </Grid>
          </Content>
        </RecipeDetailCard>
      </ContentShell>
      <Footer />
    </PageShell>
  );
}

export default RecipeDetail;
