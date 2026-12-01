import React, { useState } from 'react';
import Navbar from './components/Navbar';
import PopupSucesso from './components/PopupSucesso';
import VagasCadastradas from './pages/VagasCadastradas';
import VagasDisponiveis from './pages/VagasDisponiveis';
import CadastroReserva from './pages/CadastroReserva';
import { RESERVAS_INICIAIS, TOTAL_VAGAS } from './data/mockVagas';

export default function App() {
  const [paginaAtual, setPaginaAtual] = useState('cadastradas');
  const [reservas, setReservas] = useState(RESERVAS_INICIAIS);
  const [vagaSelecionada, setVagaSelecionada] = useState('');
  const [popupDados, setPopupDados] = useState(null);

  const totalDisponiveis = Math.max(0, TOTAL_VAGAS - reservas.length);

  function handleMudarPagina(pagina) {
    if (pagina !== 'cadastro') {
      setVagaSelecionada('');
    }
    setPaginaAtual(pagina);
  }

  function handleSelecionarVagaDisponivel(numeroVaga) {
    setVagaSelecionada(numeroVaga);
    setPaginaAtual('cadastro');
  }

  function handleCadastrarReserva(novaReserva) {
    setReservas((prev) => [novaReserva, ...prev]);
    setVagaSelecionada('');
    setPopupDados(novaReserva);
  }

  function handleLiberarVaga(id) {
    setReservas((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="layout">
      <Navbar
        paginaAtual={paginaAtual}
        onMudarPagina={handleMudarPagina}
        totalCadastradas={reservas.length}
        totalDisponiveis={totalDisponiveis}
      />

      <main className="container">
        {paginaAtual === 'cadastradas' && (
          <VagasCadastradas
            reservas={reservas}
            onLiberarVaga={handleLiberarVaga}
            onIrParaCadastro={() => handleMudarPagina('cadastro')}
          />
        )}

        {paginaAtual === 'disponiveis' && (
          <VagasDisponiveis
            reservas={reservas}
            onSelecionarVaga={handleSelecionarVagaDisponivel}
          />
        )}

        {paginaAtual === 'cadastro' && (
          <CadastroReserva
            reservas={reservas}
            vagaInicial={vagaSelecionada}
            onCadastrar={handleCadastrarReserva}
          />
        )}
      </main>

      <PopupSucesso
        dados={popupDados}
        onFechar={() => setPopupDados(null)}
        onIrParaLista={() => {
          setPopupDados(null);
          setPaginaAtual('cadastradas');
        }}
      />
    </div>
  );
}
