import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeedbackToast from "../components/FeedbackToast";
import { API_URL, createRecipe, getRecipeCategories } from "../services/api";
import { useUser } from "../context/UserContext";
import { useEffect } from "react";

const Container = styled.div`
  background-color: #fffaf7;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Quicksand", sans-serif;
`;

const Content = styled.main`
  flex: 1;
  padding: 3rem 2rem 4rem;
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
`;

const Form = styled.form`
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 12px 32px rgba(217, 79, 112, 0.12);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  box-sizing: border-box;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const Label = styled.label`
  color: #7a4657;
  font-weight: 700;
  font-size: 0.95rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #f5d9e3;
  border-radius: 12px;
  font-size: 1rem;
  box-sizing: border-box;
  font-family: "Quicksand", sans-serif;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #f5d9e3;
  border-radius: 12px;
  font-size: 1rem;
  min-height: 110px;
  resize: vertical;
  box-sizing: border-box;
  font-family: "Quicksand", sans-serif;
`;

const SectionTitle = styled.h3`
  color: #d94f70;
  margin: 0;
  font-size: 1.1rem;
`;

const DynamicGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const IngredientBox = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 0.75rem;
`;

const StepBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Button = styled.button`
  background: #d94f70;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 0.9rem 1.4rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
  width: 100%;

  &:hover {
    transform: translateY(-2px);
    opacity: 0.98;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecondaryButton = styled(Button)`
  background: #f9e3ea;
  color: #7a4657;
  width: auto;
  align-self: flex-start;
  min-width: 200px;
`;

const ImageUploadBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const PreviewImage = styled.img`
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid #f5d9e3;
  background: #fff7f8;
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const UploadLabel = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1rem;
  background: #fff6f8;
  color: #d94f70;
  border: 1px dashed #e8a7b9;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  width: fit-content;
`;

const FormTitle = styled.h2`
  font-family: "Great Vibes", cursive;
  font-size: 3rem;
  color: #d94f70;
  text-align: center;
  margin-bottom: 2rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid #f5d9e3;
  border-radius: 12px;
  font-size: 1rem;
  box-sizing: border-box;
  font-family: "Quicksand", sans-serif;
  background: #fff;
`;

function CrearReceta() {
  const { user, setUser } = useUser();
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tiempo, setTiempo] = useState("");
  const [imagen, setImagen] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [ingredientes, setIngredientes] = useState([{ nombre: "", cantidad: "" }]);
  const [pasos, setPasos] = useState([{ paso_numero: 1, descripcion: "" }]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  

  useEffect(() => {
  const verifySession = async () => {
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
    }
  };

  verifySession();
}, [navigate]);

useEffect(() => {
  const fetchCategorias = async () => {
    const result = await getRecipeCategories();
    if (result.success) setCategorias(result.categorias);
  };
  fetchCategorias();
}, []);


  //  Agregar ingrediente
  const addIngrediente = () => {
    setIngredientes([...ingredientes, { nombre: "", cantidad: "" }]);
  };

  //  Agregar paso
  const addPaso = () => {
    setPasos([...pasos, { paso_numero: pasos.length + 1, descripcion: "" }]);
  };

  //  Manejar cambios
  const handleIngredienteChange = (index, field, value) => {
    const newIngredientes = [...ingredientes];
    newIngredientes[index][field] = value;
    setIngredientes(newIngredientes);
  };

  const handlePasoChange = (index, value) => {
    const newPasos = [...pasos];
    newPasos[index].descripcion = value;
    setPasos(newPasos);
  };

  //  Enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("descripcion", descripcion);
      formData.append("tiempo_preparacion", tiempo);
      formData.append("ingredientes", JSON.stringify(ingredientes));
      formData.append("pasos", JSON.stringify(pasos));
      formData.append("categoria_id", categoriaId);
      if (imagen) formData.append("imagen", imagen);

      const data = await createRecipe(formData);

      if (data.success) {
        setMessageType("success");
        setMessage("Receta creada exitosamente 🎉");
        navigate(`/perfil/${user.id}`, { replace: true });
      } else {
        setMessageType("error");
        setMessage(data.error || "Error al crear receta");
      }
    } catch (error) {
      setMessageType("error");
      setMessage("Ocurrió un error al crear la receta.");
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <Container>
      <Header user={user} />
      <Content>
        <FormTitle>Crear nueva receta</FormTitle>
        <Form onSubmit={handleSubmit}>
          <FieldGroup>
            <Label htmlFor="titulo">Título</Label>
            <Input
              id="titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="descripcion">Descripción</Label>
            <TextArea
              id="descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="tiempo">Tiempo de preparación (minutos)</Label>
            <Input
              id="tiempo"
              type="number"
              value={tiempo}
              onChange={(e) => setTiempo(e.target.value)}
              required
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="categoria">Categoría</Label>
            <Select
              id="categoria"
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              required
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </Select>
          </FieldGroup>

          <FieldGroup>
            <Label>Imagen</Label>
            <ImageUploadBox>
              {previewImage ? (
                <PreviewImage src={previewImage} alt="Vista previa de la receta" />
              ) : (
                <PreviewImage
                  src="https://via.placeholder.com/900x420?text=Sin+Imagen"
                  alt="Sin imagen disponible"
                />
              )}

              <UploadLabel htmlFor="recipe-image-upload">Seleccionar imagen</UploadLabel>
              <HiddenFileInput
                id="recipe-image-upload"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setImagen(file);
                  setPreviewImage(URL.createObjectURL(file));
                }}
              />
            </ImageUploadBox>
          </FieldGroup>

          <FieldGroup>
            <SectionTitle>Ingredientes</SectionTitle>
            <DynamicGroup>
              {ingredientes.map((ing, index) => (
                <IngredientBox key={index}>
                  <Input
                    type="text"
                    placeholder="Cantidad"
                    value={ing.cantidad}
                    onChange={(e) =>
                      handleIngredienteChange(index, "cantidad", e.target.value)
                    }
                    required
                  />
                  <Input
                    type="text"
                    placeholder="Nombre"
                    value={ing.nombre}
                    onChange={(e) =>
                      handleIngredienteChange(index, "nombre", e.target.value)
                    }
                    required
                  />
                </IngredientBox>
              ))}
              <SecondaryButton type="button" onClick={addIngrediente}>
                ➕ Agregar ingrediente
              </SecondaryButton>
            </DynamicGroup>
          </FieldGroup>

          <FieldGroup>
            <SectionTitle>Pasos</SectionTitle>
            <DynamicGroup>
              {pasos.map((paso, index) => (
                <StepBox key={index}>
                  <Label>Paso {paso.paso_numero}</Label>
                  <TextArea
                    placeholder="Descripción del paso"
                    value={paso.descripcion}
                    onChange={(e) => handlePasoChange(index, e.target.value)}
                    required
                  />
                </StepBox>
              ))}
              <SecondaryButton type="button" onClick={addPaso}>
                ➕ Agregar paso
              </SecondaryButton>
            </DynamicGroup>
          </FieldGroup>

          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Guardando..." : "Guardar receta"}
          </Button>
        </Form>
      </Content>
      <FeedbackToast
        open={Boolean(message)}
        message={message}
        type={messageType}
        onClose={() => setMessage("")}
      />
      <Footer />
    </Container>
  );
}

export default CrearReceta;
