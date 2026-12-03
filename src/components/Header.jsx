import { NavLink } from "react-router";
import { portfolio } from "../data/portfolio";

function Header() {
  const navigation = [
    { label: "Página inicial", path: "/" },
    { label: "Mestrado", path: "/mestrado" },
    { label: "Projetos", path: "/projetos" },
    { label: "Mídia", path: "/midia" },
    { label: "Publicações", path: "/publicacoes" },
    { label: "Currículo", path: "/curriculo" },
    { label: "Contatos", path: "/contatos" },
  ];

  return (
    <header className="header">
      <NavLink to="/" className="brand">
        <span className="brand-name">{portfolio.name}</span>
        <span className="brand-dot">.</span>
      </NavLink>

      <nav className="navigation" aria-label="Navegação principal">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;