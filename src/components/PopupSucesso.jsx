import React from 'react';

export default function PopupSucesso({ dados, onFechar, onIrParaLista }) {
  if (!dados) return null;

  return (
    <div className="popup-overlay" role="dialog" aria-modal="true" aria-labelledby="popup-titulo">
      <div className="popup-box">
        <div className="popup-check">✓</div>
        <h2 id="popup-titulo">Cadastro realizado com sucesso!</h2>
        <p className="popup-texto">
          A reserva da <strong>Vaga {dados.vaga}</strong> foi salva e os dados do formulário foram
          registrados no <code>console.log</code>.
        </p>

        <div className="popup-detalhes">
          <p><strong>Proprietário:</strong> {dados.proprietario}</p>
          <p><strong>Apartamento:</strong> {dados.apartamento} — {dados.bloco}</p>
          <p><strong>Veículo:</strong> {dados.modelo} ({dados.cor})</p>
          <p><strong>Placa:</strong> {dados.placa}</p>
        </div>

        <div className="popup-botoes">
          <button type="button" className="btn btn-outline" onClick={onFechar}>
            Fazer novo cadastro
          </button>
          <button type="button" className="btn btn-primary" onClick={onIrParaLista}>
            Ver vagas cadastradas
          </button>
        </div>
      </div>
    </div>
  );
}
