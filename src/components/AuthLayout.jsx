import styled from "styled-components";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpeg";
import halloweenBg from "../assets/images/halloween-bg.jpg";
import navidadBg from "../assets/images/Navidad.jpg";
import defaultBg from "../assets/images/default-bg.jpg";

const backgrounds = {
  halloween: `url(${halloweenBg})`,
  christmas: `url(${navidadBg})`,
  default: `url(${defaultBg})`,
};

const getSeasonBackground = () => {
  const month = new Date().getMonth() + 1;
  if (month === 10) return backgrounds.halloween;
  if (month === 12) return backgrounds.christmas;
  return backgrounds.default;
};

const Page = styled.main`
  --auth-accent: #d88ca0;
  --auth-accent-strong: #bd6d84;
  --auth-ink: #2f2427;
  --auth-muted: #806d73;

  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: clamp(16px, 4vw, 48px);
  background-color: #fffaf7;
  background-image:
    linear-gradient(rgba(255, 250, 247, 0.3), rgba(255, 244, 246, 0.55)),
    ${(props) => props.$backgroundImage};
  background-position: center;
  background-size: cover;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;

  * {
    box-sizing: border-box;
  }
`;

const Shell = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  width: min(100%, 1040px);
  min-height: 620px;
  overflow: hidden;
  border: 1px solid rgba(120, 90, 96, 0.13);
  border-radius: 30px;
  background: #fff;
  box-shadow: 0 28px 80px rgba(94, 69, 76, 0.2);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const BrandPanel = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: clamp(30px, 5vw, 58px);
  background:
    radial-gradient(circle at 12% 18%, rgba(216, 140, 160, 0.2) 0 8px, transparent 9px),
    radial-gradient(circle at 88% 76%, rgba(216, 140, 160, 0.2) 0 14px, transparent 15px),
    linear-gradient(145deg, #fffaf7 8%, #f8e9ec 100%);

  &::before,
  &::after {
    position: absolute;
    z-index: 0;
    border: 1px solid rgba(216, 140, 160, 0.2);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  &::before {
    width: 280px;
    height: 280px;
    right: -140px;
    top: -100px;
  }

  &::after {
    width: 210px;
    height: 210px;
    left: -125px;
    bottom: -100px;
  }

  @media (max-width: 760px) {
    min-height: 230px;
    padding: 24px;
  }
`;

const BrandEyebrow = styled.p`
  position: relative;
  z-index: 1;
  margin: 0;
  color: #a45e73;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.2em;
`;

const BrandContent = styled.div`
  position: relative;
  z-index: 1;
`;

const Logo = styled.img`
  width: min(100%, 330px);
  margin: 0 0 28px;
  border-radius: 14px;
  mix-blend-mode: multiply;

  @media (max-width: 760px) {
    width: min(100%, 240px);
    margin-bottom: 16px;
  }
`;

const BrandTitle = styled.h1`
  max-width: 360px;
  margin: 0 0 14px;
  color: #3b2b31;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 600;
  line-height: 1.08;
`;

const BrandDescription = styled.p`
  max-width: 350px;
  margin: 0;
  color: #806d73;
  font-size: 1rem;
  line-height: 1.7;
`;

const BrandFootnote = styled.p`
  position: relative;
  z-index: 1;
  margin: 32px 0 0;
  color: #806d73;
  font-size: 0.82rem;
  letter-spacing: 0.04em;

  @media (max-width: 760px) {
    display: none;
  }
`;

const FormPanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(30px, 6vw, 76px);
`;

const FormContent = styled.div`
  width: min(100%, 390px);
`;

const Eyebrow = styled.p`
  margin: 0 0 10px;
  color: #a45e73;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  margin: 0;
  color: #2f2427;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2rem, 4vw, 2.65rem);
  font-weight: 600;
  letter-spacing: -0.035em;
`;

const Description = styled.p`
  margin: 12px 0 30px;
  color: #806d73;
  font-size: 0.98rem;
  line-height: 1.6;
`;

const Footer = styled.p`
  margin: 24px 0 0;
  color: #806d73;
  font-size: 0.9rem;
  text-align: center;
`;

const AuthLink = styled(Link)`
  color: #a45e73;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: #8d4a60;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &:focus-visible {
    border-radius: 3px;
    outline: 2px solid #bd6d84;
    outline-offset: 3px;
  }
`;

export const Form = styled.form`
  display: grid;
  gap: 18px;
`;

export const Field = styled.div`
  display: grid;
  gap: 8px;
`;

export const Label = styled.label`
  color: #49393f;
  font-size: 0.9rem;
  font-weight: 700;
`;

export const Input = styled.input`
  width: 100%;
  min-height: 52px;
  padding: 0 16px;
  border: 1px solid #ead8dc;
  border-radius: 12px;
  background: #fffdfc;
  color: #2f2427;
  font-size: 0.96rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;

  &::placeholder {
    color: #a39398;
  }

  &:hover {
    border-color: #d8b5bf;
  }

  &:focus {
    border-color: #bd6d84;
    outline: none;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(216, 140, 160, 0.18);
  }
`;

export const Button = styled.button`
  width: 100%;
  min-height: 52px;
  margin-top: 6px;
  border: 0;
  border-radius: 12px;
  background: #bd6d84;
  color: #fff;
  cursor: pointer;
  font-size: 0.98rem;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(189, 109, 132, 0.2);
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: #a85a72;
    box-shadow: 0 11px 22px rgba(189, 109, 132, 0.28);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 3px solid rgba(189, 109, 132, 0.4);
    outline-offset: 3px;
  }
`;

function AuthLayout({ eyebrow, title, description, footerText, linkText, linkTo, children }) {
  return (
    <Page $backgroundImage={getSeasonBackground()}>
      <Shell aria-label={title}>
        <BrandPanel>
          <BrandEyebrow>COCINA · COMPARTE · DISFRUTA</BrandEyebrow>
          <BrandContent>
            <Logo src={logo} alt="CookHub, recetas de cocina" />
            <BrandTitle>Tu cocina, tu comunidad.</BrandTitle>
            <BrandDescription>
              Encuentra inspiración, comparte tus recetas favoritas y disfruta
              cada momento alrededor de la mesa.
            </BrandDescription>
          </BrandContent>
          <BrandFootnote>Un espacio para quienes aman cocinar.</BrandFootnote>
        </BrandPanel>
        <FormPanel>
          <FormContent>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Title>{title}</Title>
            <Description>{description}</Description>
            {children}
            <Footer>
              {footerText} <AuthLink to={linkTo}>{linkText}</AuthLink>
            </Footer>
          </FormContent>
        </FormPanel>
      </Shell>
    </Page>
  );
}

export default AuthLayout;
