import { useState } from 'react';
import { registerUser } from '../services/api';
import '../styles/register.css';
import logo from '../assets/logo.jpeg';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await registerUser(formData);
    if (result.success) {
      setMessage('Registro exitoso');
      setFormData({ nombre: '', email: '', password: '' }); 
      setTimeout(() => navigate('/login'), 1500); 
    } else {
      setMessage(result.error || 'Error al registrar');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <img src={logo} alt="Logo SweetCrumbs" className="logo" />
        <h2>Crear cuenta 🍰</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="input-field"
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
          />
          <input
            className="input-field"
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            className="input-field"
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
          />
          <button className="button" type="submit">Registrarme</button>
        </form>
        {message && <p className="message">{message}</p>}
        <a href="/login" className="link">¿Ya tienes cuenta? Inicia sesión</a>
      </div>
    </div>
  );
}
export default Register;
