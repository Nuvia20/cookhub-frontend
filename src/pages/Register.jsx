import { useState, useEffect } from "react";
import { registerUser } from "../services/api";
import logo from "../assets/logo.jpeg";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import FeedbackToast from "../components/FeedbackToast";
import halloweenBg from "../assets/images/halloween-bg.jpg";
import navidadBg from "../assets/images/Navidad.jpg";
import defaultBg from "../assets/images/default-bg.jpg";

// 🎨 Estilos
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #fff6f8;
  background-image: ${(props) => props.bgImage};
  background-size: cover;
  background-position: center;
  font-family: "Great Vibes", cursive, "Quicksand", sans-serif;
`;

const Card = styled.div`
  background-color: #ffeef3;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(255, 182, 193, 0.4);
  padding: 60px 50px;   /* 👈 más grande */
  width: 500px;         /* 👈 más ancho */
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(255, 182, 193, 0.2);

  &:hover {
    transform: scale(1.03);
    box-shadow: 0 12px 35px rgba(255, 182, 193, 0.5);
  }
`;

const Logo = styled.img`
  display: block;        
  margin: 0 auto 30px;  
  width: 250px;
  border-radius: 10px;
  border: 2px solid rgba(217, 79, 112, 0.2);
`;


const Title = styled.h2`
  color: #d94f70;
  font-size: 32px;
  margin-bottom: 25px;
  font-family: "Great Vibes", cursive;
  font-weight: 400;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  margin: 12px 0;
  border: 1px solid #f8cdd0;
  border-radius: 12px;
  background-color: #fff;
  font-size: 16px;
  font-family: "Quicksand", sans-serif;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #d94f70;
    box-shadow: 0 0 0 2px rgba(217, 79, 112, 0.2);
  }
`;

const Button = styled.button`
  background-color: #d94f70;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 12px;
  cursor: pointer;
  width: 100%;
  font-weight: 600;
  font-size: 16px;
  margin-top: 15px;
  font-family: "Quicksand", sans-serif;
  transition: background-color 0.3s ease, transform 0.1s ease;

  &:hover {
    background-color: #c43e61;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Link = styled.a`
  margin-top: 20px;
  color: #d94f70;
  font-size: 14px;
  text-decoration: none;
  font-family: "Quicksand", sans-serif;
  transition: color 0.3s ease;

  &:hover {
    color: #c43e61;
    text-decoration: underline;
  }
`;

function Register() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();
  const [seasonBackground, setSeasonBackground] = useState("");

  useEffect(() => {
    const month = new Date().getMonth() + 1;
    if (month === 10) {
      setSeasonBackground(`url(${halloweenBg})`);
    } else if (month === 12) {
      setSeasonBackground(`url(${navidadBg})`);
    } else {
      setSeasonBackground(`url(${defaultBg})`);
    }
  }, []);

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
    <Container bgImage={seasonBackground}>
      <Card>
        <Logo src={logo} alt="Logo CookHub" />
        <Title>Crear cuenta 🍰</Title>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
          />
          <Input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
          />
          <Input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
          />
          <Button type="submit">Registrarme</Button>
        </form>
        <Link href="/login">¿Ya tienes cuenta? Inicia sesión</Link>
      </Card>
      <FeedbackToast
        open={Boolean(message)}
        message={message}
        type={messageType}
        onClose={() => setMessage("")}
      />
    </Container>
  );
}

export default Register;
