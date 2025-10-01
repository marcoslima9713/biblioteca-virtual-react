import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">Biblioteca Virtual</h1>
        <nav className="nav">
          <Link to="/" className="nav-link">Início</Link>
          <Link to="/livros" className="nav-link">Livros</Link>
          <Link to="/sobre" className="nav-link">Sobre</Link>
          <Link to="/contato" className="nav-link">Contato</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

