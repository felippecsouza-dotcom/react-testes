import React, { useState } from 'react';

export default function VagasCadastradas({ reservas, onLiberarVaga, onIrParaCadastro }) {
  const [filtro, setFiltro] = useState('');

  const termo = filtro.trim().toLowerCase();
  const listaFiltrada = reservas.filter((item) => {
    if (!termo) return true;
    return (
      item.proprietario.toLowerCase().includes(termo) ||
      item.placa.toLowerCase().includes(termo) ||
      item.modelo.toLowerCase().includes(termo) ||
      item.bloco.toLowerCase().includes(termo) ||
      item.apartamento.toLowerCase().includes(termo) ||
      String(item.vaga).toLowerCase().includes(termo)
    );
  });

  function handleLiberar(reserva) {
    if (window.confirm(`Liberar a vaga ${reserva.vaga} de ${reserva.proprietario}?`)) {
      onLiberarVaga(reserva.id);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Vagas Cadastradas</h2>
          <p>Lista de todas as vagas atualmente reservadas no condomínio.</p>
        </div>

        <div className="panel-actions">
          <input
            type="search"
            className="input-search"
            placeholder="Filtrar por placa, nome, vaga..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
          <button type="button" className="btn btn-primary" onClick={onIrParaCadastro}>
            Nova Reserva
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Vaga</th>
              <th>Placa</th>
              <th>Proprietário</th>
              <th>Apto / Bloco</th>
              <th>Modelo</th>
              <th>Cor</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {listaFiltrada.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-row">
                  Nenhuma vaga cadastrada encontrada.
                </td>
              </tr>
            ) : (
              listaFiltrada.map((item) => (
                <tr key={item.id}>
                  <td>
                    <span className="badge-vaga">Vaga {item.vaga}</span>
                  </td>
                  <td>
                    <span className="badge-placa">{item.placa}</span>
                  </td>
                  <td><strong>{item.proprietario}</strong></td>
                  <td>Apto {item.apartamento} ({item.bloco})</td>
                  <td>{item.modelo}</td>
                  <td>{item.cor}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger-sm"
                      onClick={() => handleLiberar(item)}
                    >
                      Liberar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
