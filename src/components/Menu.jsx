import React from "react";
import { Link, useLocation } from "react-router-dom";

function Menu() {
  const location = useLocation();

  const linkStyle = (path) => ({
    display: "block",
    padding: "8px 12px",
    borderRadius: "4px",
    backgroundColor: location.pathname === path ? "#007bff" : "transparent",
    color: location.pathname === path ? "#fff" : "#333",
    marginBottom: "10px"
  });

  return (
    <nav>
      <h3>Menú</h3>
      <ul>
        <li><Link style={linkStyle("/")} to="/">Página Inicial</Link></li>
        <li><Link style={linkStyle("/sumadora")} to="/sumadora">Sumadora</Link></li>
        <li><Link style={linkStyle("/traductor")} to="/traductor">Traductor de Números</Link></li>
        <li><Link style={linkStyle("/tabla")} to="/tabla">Tabla de Multiplicar</Link></li>
        <li><Link style={linkStyle("/experiencia")} to="/experiencia">Experiencia Personal</Link></li>
      </ul>
    </nav>
  );
}

export default Menu;
