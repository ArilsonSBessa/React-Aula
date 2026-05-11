// Header.jsx
import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Meu Site</h1>

      <nav>
        <ul className="menu">
          <li><a href="/">Home</a></li>
          <li><a href="/sobre">Sobre</a></li>
          <li><a href="/contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;