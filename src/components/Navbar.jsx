import React from 'react';

export default function Navbar({ paginaAtual, onMudarPagina, totalCadastradas, totalDisponiveis }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => onMudarPagina('cadastradas')}>
          <span className="logo-badge">P</span>
          <div>
            <h1>Estacionamento Condomínio</h1>
            <p>Gestão de Vagas em ReactJS</p>
          </div>
        </div>

        <nav className="navbar-links" aria-label="Menu principal">
          <button
            type="button"
            className={paginaAtual === 'cadastradas' ? 'nav-item active' : 'nav-item'}
            onClick={() => onMudarPagina('cadastradas')}
          >
            Vagas Cadastradas ({totalCadastradas})
          </button>

          <button
            type="button"
            className={paginaAtual === 'disponiveis' ? 'nav-item active' : 'nav-item'}
            onClick={() => onMudarPagina('disponiveis')}
          >
            Vagas Disponíveis ({totalDisponiveis})
          </button>

          <button
            type="button"
            className={paginaAtual === 'cadastro' ? 'nav-item nav-cta active' : 'nav-item nav-cta'}
            onClick={() => onMudarPagina('cadastro')}
          >
            + Cadastrar Reserva
          </button>
        </nav>
      </div>
    </header>
  );
}
