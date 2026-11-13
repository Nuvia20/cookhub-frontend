import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useUser } from "../context/UserContext";
import { getRecipeCategories } from "../services/api";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.1rem 2.5rem;
  background: rgba(255, 246, 248, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 8px 20px rgba(217, 79, 112, 0.08);
  font-family: "Quicksand", sans-serif;
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid rgba(217, 79, 112, 0.08);
`;

const BrandLink = styled(Link)`
  font-family: "Great Vibes", cursive;
  font-size: 2.3rem;
  color: #d94f70;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: #c43e61;
  }
`;

const Nav = styled.nav`
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 2.2rem;
  flex-wrap: wrap;
`;

const NavItem = styled(NavLink)`
  font-size: 1rem;
  color: #5a4d52;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease, transform 0.2s ease;

  &.active {
    color: #d94f70;
  }

  &:hover {
    color: #c43e61;
    transform: translateY(-1px);
  }
`;

const CategoryMenuWrap = styled.div`
  position: relative;
`;

const CategoryTrigger = styled.button`
  font-size: 1.2rem;
  color: #d94f70;
  background: transparent;
  border: none;
  font-weight: 700;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  transition: all 0.25s ease;

  &:hover {
    background: rgba(217, 79, 112, 0.12);
    color: #c43e61;
  }
`;

const CategoryDropdown = styled.div`
  position: absolute;
  top: calc(100% + 0.8rem);
  left: 50%;
  transform: translateX(-50%);
  min-width: 260px;
  background: rgba(217, 79, 112, 0.12); /* rosa translúcido */
  border: 1px solid rgba(217, 79, 112, 0.25);
  border-radius: 16px;
  box-shadow: 0 18px 36px rgba(217, 79, 112, 0.25);
  padding: 0.8rem;
  z-index: 20;
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  align-items: center; /* 👈 centra las opciones */
`;

const CategoryOption = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  text-align: center; /* 👈 centra el texto */
  color: #5a4d52;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem; /* 👈 más grande */
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: rgba(217, 79, 112, 0.18); /* hover rosa más intenso */
    color: #d94f70;
    transform: scale(1.05); /* 👈 efecto de agrandarse */
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AdminLink = styled(Link)`
  background: linear-gradient(135deg, #d94f70, #c43e61);
  color: #fff;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba(217, 79, 112, 0.18);

  &:hover {
    background: linear-gradient(135deg, #c43e61, #b53355);
  }
`;

const LogoutButton = styled.button`
  background-color: transparent;
  border: 2px solid #d94f70;
  color: #d94f70;
  padding: 0.68rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.2s ease;

  &:hover {
    background-color: #d94f70;
    color: #fff;
  }
`;

function Header() {
  const { user, setUser } = useUser();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      const result = await getRecipeCategories();
      if (result.success) {
        setCategories(result.categorias);
      }
    };
    loadCategories();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login", { replace: true });
  };

  const role = user?.roles?.length ? user.roles[0] : "usuario";

  const navItems = [
    { label: "Inicio", to: "/dashboard" },
    { label: "Crear receta", to: "/recetas/crear" },
    { label: "Mi perfil", to: user?.id ? `/perfil/${user.id}` : "/login" },
  ];

  const handleCategorySelect = (category) => {
    const basePath = user?.id ? `/usuarios/${user.id}/recetas` : "/dashboard";
    const params = new URLSearchParams();
    params.set("categoria", String(category.id));
    params.set("categoria_nombre", category.nombre);
    navigate(`${basePath}?${params.toString()}`);
    setShowCategoryMenu(false);
  };

  const handleShowAll = () => {
    const basePath = user?.id ? `/usuarios/${user.id}/recetas` : "/dashboard";
    navigate(basePath);
    setShowCategoryMenu(false);
  };

  return (
    <HeaderContainer>
      <BrandLink to="/dashboard">CookHub</BrandLink>

      <Nav aria-label="Navegación principal">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            to={item.to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {item.label}
          </NavItem>
        ))}

        <CategoryMenuWrap
          onMouseEnter={() => setShowCategoryMenu(true)}
          onMouseLeave={() => setShowCategoryMenu(false)}
        >
          <CategoryTrigger type="button">Categorías</CategoryTrigger>

          {showCategoryMenu && (
            <CategoryDropdown>
              <CategoryOption type="button" onClick={handleShowAll}>
                Ver todas
              </CategoryOption>
              {categories.map((category) => (
                <CategoryOption
                  key={category.id}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                >
                  {category.nombre}
                </CategoryOption>
              ))}
            </CategoryDropdown>
          )}
        </CategoryMenuWrap>
      </Nav>

      <Actions>
        {role === "admin" && <AdminLink to="/admin">Panel admin</AdminLink>}
        {user && (
          <LogoutButton onClick={handleLogout}>Cerrar sesión</LogoutButton>
        )}
      </Actions>
    </HeaderContainer>
  );
}

export default Header;
