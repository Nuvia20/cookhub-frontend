import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import '../styles/register.css';
import logo from '../assets/logo.jpeg';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginUser(formData);
    if (result.success) {
      localStorage.setItem('token', result.token); // 👈 guardar JWT
      setMessage('Login exitoso 🎉');
      setTimeout(() => navigate('/dashboard'), 1500); // 👈 redirigir a vista protegida
    } else {
      setMessage(result.error || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <img src={logo} alt="Logo" className="logo" />
        <h2>Iniciar sesión 🍩</h2>
        <form onSubmit={handleSubmit}>
          <input className="input-field" type="email" name="email" placeholder="Correo electrónico"
            value={formData.email} onChange={handleChange} />
          <input className="input-field" type="password" name="password" placeholder="Contraseña"
            value={formData.password} onChange={handleChange} />
          <button className="button" type="submit">Entrar</button>
        </form>
        {message && <p className="message">{message}</p>}
        <a href="/register" className="link">¿No tienes cuenta? Regístrate</a>
      </div>
    </div>
  );
}

export default Login;
