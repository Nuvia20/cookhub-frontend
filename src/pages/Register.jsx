import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import FeedbackToast from "../components/FeedbackToast";
import AuthLayout, {
  Button,
  Field,
  Form,
  Input,
  Label,
} from "../components/AuthLayout";

function Register() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await registerUser(formData);
    if (result.success) {
      setMessageType("success");
      setMessage("Registro exitoso 🎉");
      setFormData({ nombre: "", email: "", password: "" });
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setMessageType("error");
      setMessage(result.error || "Error al registrar");
    }
  };

  return (
    <AuthLayout
      eyebrow="Únete a la comunidad"
      title="Crea tu cuenta"
      description="Guarda tus recetas favoritas y comparte tus creaciones con otros amantes de la cocina."
      footerText="¿Ya tienes cuenta?"
      linkText="Inicia sesión"
      linkTo="/login"
    >
      <Form onSubmit={handleSubmit}>
        <Field>
          <Label htmlFor="register-name">Nombre completo</Label>
          <Input
            id="register-name"
            type="text"
            name="nombre"
            placeholder="¿Cómo te llamas?"
            autoComplete="name"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </Field>
        <Field>
          <Label htmlFor="register-email">Correo electrónico</Label>
          <Input
            id="register-email"
            type="email"
            name="email"
            placeholder="tu@correo.com"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </Field>
        <Field>
          <Label htmlFor="register-password">Contraseña</Label>
          <Input
            id="register-password"
            type="password"
            name="password"
            placeholder="Crea una contraseña"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </Field>
        <Button type="submit">Crear mi cuenta</Button>
      </Form>
      <FeedbackToast
        open={Boolean(message)}
        message={message}
        type={messageType}
        onClose={() => setMessage("")}
      />
    </AuthLayout>
  );
}

export default Register;
