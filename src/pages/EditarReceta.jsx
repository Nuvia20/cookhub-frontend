import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { assetUrl, getRecipeById, getRecipeCategories, updateRecipe } from "../services/api";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeedbackToast from "../components/FeedbackToast";

const FormShell = styled.div`
  background-color: #fffaf7;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Quicksand", sans-serif;
`;

const ContentShell = styled.main`
  flex: 1;
  padding: 3rem 2rem 4rem;
  max-width: 900px;
  margin: 0 auto;
`;

const FormCard = styled.form`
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

const SectionTitle = styled.h3`
  color: #d94f70;
  margin: 0;
  font-size: 1.1rem;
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

const IngredientRow = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 0.75rem;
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

function EditarReceta() {
  const { usuario_id, receta_id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    tiempo_preparacion: "",
    imagen_url: "",
    ingredientes: [],
    pasos: [],
  });
  const [file, setFile] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [error, setError] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const normalizeImageUrl = (value) => {
    if (!value) return "";
    if (value.startsWith("http://") || value.startsWith("https://")) return value;
    if (value.startsWith("/uploads")) return assetUrl(value);
    return value;
  };

  useEffect(() => {
    const fetchRecipe = async () => {
      const data = await getRecipeById(usuario_id, receta_id);
      if (data.success) {
        const recipeImage = normalizeImageUrl(data.receta.imagen_url || "");

        setFormData({
          titulo: data.receta.titulo || "",
          descripcion: data.receta.descripcion || "",
          tiempo_preparacion: data.receta.tiempo_preparacion || "",
          imagen_url: data.receta.imagen_url || "",
          ingredientes: data.receta.ingredientes || [],
          pasos: data.receta.pasos || [],
        });
        setCategoriaId(data.receta.categoria_id ? String(data.receta.categoria_id) : "");
        setPreviewImage(recipeImage);
      } else {
        setMessageType("error");
        setError(data.error || "No se pudo cargar la receta.");
      }
    };
    fetchRecipe();
  }, [usuario_id, receta_id]);

  useEffect(() => {
    const fetchCategorias = async () => {
      const result = await getRecipeCategories();
      if (result.success) {
        setCategorias(result.categorias);
      }
    };
    fetchCategorias();
  }, []);

  useEffect(() => {
    return () => {
      if (previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "imagen_url") {
      if (value.trim() === "") {
        setPreviewImage("");
        return;
      }
      setPreviewImage(normalizeImageUrl(value));
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setFormData((prev) => ({ ...prev, imagen_url: "" }));

    if (selectedFile.type.startsWith("image/")) {
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreviewImage(objectUrl);
    }
  };

  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...formData.ingredientes];
    newIngredients[index][field] = value;
    setFormData({ ...formData, ingredientes: newIngredients });
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.pasos];
    newSteps[index].descripcion = value;
    setFormData({ ...formData, pasos: newSteps });
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredientes: [...formData.ingredientes, { nombre: "", cantidad: "" }],
    });
  };

  const addStep = () => {
    setFormData({
      ...formData,
      pasos: [...formData.pasos, { descripcion: "" }],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const data = new FormData();
      data.append("titulo", formData.titulo);
      data.append("descripcion", formData.descripcion);
      data.append("tiempo_preparacion", formData.tiempo_preparacion);
      data.append("ingredientes", JSON.stringify(formData.ingredientes));
      data.append("pasos", JSON.stringify(formData.pasos));
      data.append("categoria_id", categoriaId);

      if (file) {
        data.append("imagen", file);
      } else if (formData.imagen_url) {
        data.append("imagen_url", formData.imagen_url);
      } else {
        data.append("imagen_url", "");
      }

      const result = await updateRecipe(usuario_id, receta_id, data);
      if (result.success) {
        setMessageType("success");
        setError("Receta actualizada correctamente 🎉");
        navigate(`/usuarios/${usuario_id}/recetas/${receta_id}`);
      } else {
        setMessageType("error");
        setError(result.error || "No se pudo actualizar la receta.");
      }
    } catch (err) {
      setMessageType("error");
      setError("Ocurrió un error al guardar la receta.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FormShell>
      <Header />
      <ContentShell>
        <h2 style={{ color: "#d94f70" }}>Editar receta</h2>
        <FormCard onSubmit={handleSubmit}>
          <FieldGroup>
            <Label htmlFor="titulo">Título</Label>
            <Input
              id="titulo"
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="descripcion">Descripción</Label>
            <TextArea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="tiempo_preparacion">Tiempo de preparación (minutos)</Label>
            <Input
              id="tiempo_preparacion"
              type="number"
              name="tiempo_preparacion"
              value={formData.tiempo_preparacion}
              onChange={handleChange}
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

              <UploadLabel htmlFor="recipe-image-upload">
                Seleccionar imagen
              </UploadLabel>
              <HiddenFileInput
                id="recipe-image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />
            </ImageUploadBox>

            <Input
              type="text"
              name="imagen_url"
              value={formData.imagen_url}
              onChange={handleChange}
              placeholder="o pega una URL de imagen"
            />
          </FieldGroup>

          <FieldGroup>
            <SectionTitle>Ingredientes</SectionTitle>
            {formData.ingredientes.map((ing, index) => (
              <IngredientRow key={index}>
                <Input
                  type="text"
                  placeholder="Cantidad"
                  value={ing.cantidad}
                  onChange={(e) =>
                    handleIngredientChange(index, "cantidad", e.target.value)
                  }
                />
                <Input
                  type="text"
                  placeholder="Nombre"
                  value={ing.nombre}
                  onChange={(e) =>
                    handleIngredientChange(index, "nombre", e.target.value)
                  }
                />
              </IngredientRow>
            ))}
            <SecondaryButton type="button" onClick={addIngredient}>
              ➕ Agregar ingrediente
            </SecondaryButton>
          </FieldGroup>

          <FieldGroup>
            <SectionTitle>Pasos</SectionTitle>
            {formData.pasos.map((step, index) => (
              <TextArea
                key={index}
                placeholder={`Paso ${index + 1}`}
                value={step.descripcion}
                onChange={(e) => handleStepChange(index, e.target.value)}
              />
            ))}
            <SecondaryButton type="button" onClick={addStep}>
              ➕ Agregar paso
            </SecondaryButton>
          </FieldGroup>

          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Guardando..." : "Guardar cambios"}
          </Button>
        </FormCard>
      </ContentShell>

      <FeedbackToast
        open={Boolean(error)}
        message={error}
        type={messageType}
        onClose={() => setError("")}
      />

      <Footer />
    </FormShell>
  );
}

export default EditarReceta;
