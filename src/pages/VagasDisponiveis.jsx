import React from 'react';
import { TOTAL_VAGAS } from '../data/mockVagas';

export default function VagasDisponiveis({ reservas, onSelecionarVaga }) {
  const vagasOcupadas = new Set(reservas.map((r) => String(r.vaga).trim()));
  const disponiveis = Array.from({ length: TOTAL_VAGAS }, (_, i) => String(i + 1)).filter(
    (num) => !vagasOcupadas.has(num)
  );

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Vagas Disponíveis</h2>
          <p>
            Exibindo <strong>{disponiveis.length}</strong> de {TOTAL_VAGAS} vagas livres para reserva.
          </p>
        </div>
      </div>

      {disponiveis.length === 0 ? (
        <p className="empty-row">Todas as vagas estão ocupadas no momento.</p>
      ) : (
        <div className="grid-vagas">
          {disponiveis.map((numero) => (
            <div key={numero} className="card-vaga">
              <span className="status-livre">Livre</span>
              <h3>Vaga {numero}</h3>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSelecionarVaga(numero)}
              >
                Reservar esta vaga
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
