import React from 'react';
import './Livros.css';

function Livros() {
  const livros = [
    { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
    { id: 2, titulo: 'O Cortiço', autor: 'Aluísio Azevedo', ano: 1890 },
    { id: 3, titulo: 'Grande Sertão: Veredas', autor: 'Guimarães Rosa', ano: 1956 },
    { id: 4, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', ano: 1881 },
    { id: 5, titulo: 'Capitães da Areia', autor: 'Jorge Amado', ano: 1937 },
    { id: 6, titulo: 'Vidas Secas', autor: 'Graciliano Ramos', ano: 1938 }
  ];

  return (
    <div className="livros">
      <div className="livros-container">
        <h2>Nossa Coleção de Livros</h2>
        <div className="livros-grid">
          {livros.map(livro => (
            <div key={livro.id} className="livro-card">
              <h3>{livro.titulo}</h3>
              <p className="autor">Autor: {livro.autor}</p>
              <p className="ano">Ano: {livro.ano}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Livros;

