import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { useUser } from "../context/UserContext";
import FeedbackToast from "../components/FeedbackToast";
import AuthLayout, {
  Button,
  Field,
  Form,
  Input,
  Label,
} from "../components/AuthLayout";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();
  const { setUser } = useUser();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginUser(formData);

    if (result.success) {
      localStorage.setItem("token", result.token);

      if (result.usuario) {
        localStorage.setItem("user", JSON.stringify(result.usuario));
        setUser(result.usuario);
      }

      setMessageType("success");
      setMessage("Login exitoso ");
      navigate("/dashboard", { replace: true });
    } else {
      setMessageType("error");
      setMessage(result.error || "Error al iniciar sesión");
    }
  };

  return (
    <AuthLayout
      eyebrow="Bienvenido de vuelta"
      title="Iniciar sesión"
      description="Accede a tu cuenta y sigue descubriendo nuevas ideas para cocinar."
      footerText="¿No tienes cuenta?"
      linkText="Regístrate"
      linkTo="/register"
    >
      <Form onSubmit={handleSubmit}>
        <Field>
          <Label htmlFor="login-email">Correo electrónico</Label>
          <Input
            id="login-email"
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
          <Label htmlFor="login-password">Contraseña</Label>
          <Input
            id="login-password"
            type="password"
            name="password"
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </Field>
        <Button type="submit">Entrar a CookHub</Button>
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

export default Login;
