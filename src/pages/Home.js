import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h2>Bem-vindo à Biblioteca Virtual</h2>
        <p className="home-description">
          Descubra um mundo de conhecimento e aventuras através dos nossos livros.
          Nossa biblioteca oferece uma ampla coleção de títulos para todos os gostos.
        </p>
        <div className="home-features">
          <div className="feature-card">
            <h3>Variedade</h3>
            <p>Livros de diversos gêneros e autores</p>
          </div>
          <div className="feature-card">
            <h3>Acesso Fácil</h3>
            <p>Navegue facilmente pela nossa coleção</p>
          </div>
          <div className="feature-card">
            <h3>Gratuito</h3>
            <p>Acesso livre a todos os títulos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

