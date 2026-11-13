import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const FooterContainer = styled.footer`
  background-color: #fff6f8;
  padding: 1.5rem 3rem;
  font-family: "Quicksand", sans-serif;
  color: #555;
  border-top: 2px solid rgba(255, 182, 193, 0.3);

  display: flex;              /* 👈 organiza en fila */
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;            /* 👈 se adapta en pantallas pequeñas */
`;

const Brand = styled.div`
  text-align: left;

  p.footer-brand {
    font-family: "Great Vibes", cursive;
    font-size: 1.8rem;
    color: #d94f70;
    margin: 0;
  }

  p.footer-tagline {
    font-size: 0.9rem;
    margin: 0;
  }
`;

const Links = styled.div`
  display: flex;
  gap: 1.5rem;

  a {
    text-decoration: none;
    color: #d94f70;
    font-weight: 500;
    transition: color 0.3s ease;

    &:hover {
      color: #c43e61;
      text-decoration: underline;
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: #d94f70;
    font-size: 1.3rem;
    transition: color 0.3s ease, transform 0.2s ease;

    &:hover {
      color: #c43e61;
      transform: translateY(-3px);
    }
  }
`;

const Copy = styled.p`
  font-size: 0.8rem;
  color: #777;
  margin: 0;
`;

function Footer() {
  return (
    <FooterContainer>
      <Brand>
        <p className="footer-brand">CookHub</p>
        <p className="footer-tagline">Comparte. Descubre. Cocina.</p>
      </Brand>

      <Links>
        <Link to="/dashboard">Inicio</Link>
        <a href="#contacto">Contacto</a>
        <a href="#privacidad">Privacidad</a>
      </Links>

      <SocialIcons>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <FaTwitter />
        </a>
      </SocialIcons>

      <Copy>© 2026 CookHub</Copy>
    </FooterContainer>
  );
}

export default Footer;