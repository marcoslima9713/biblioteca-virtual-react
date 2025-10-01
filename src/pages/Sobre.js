import React from 'react';
import './Sobre.css';

function Sobre() {
  return (
    <div className="sobre">
      <div className="sobre-container">
        <h2>Sobre Nós</h2>
        <div className="sobre-content">
          <p>
            A Biblioteca Virtual foi criada com o objetivo de facilitar o acesso à leitura
            e promover a cultura literária. Somos uma plataforma dedicada a conectar
            leitores com grandes obras da literatura.
          </p>
          <p>
            Nossa missão é democratizar o acesso ao conhecimento e incentivar o hábito
            da leitura em todas as idades. Acreditamos que a leitura transforma vidas
            e constrói sociedades mais justas e informadas.
          </p>
          <div className="sobre-stats">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Livros no Acervo</p>
            </div>
            <div className="stat-item">
              <h3>10.000+</h3>
              <p>Leitores Ativos</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Autores Nacionais</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sobre;

