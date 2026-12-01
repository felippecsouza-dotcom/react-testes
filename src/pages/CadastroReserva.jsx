import React, { useEffect, useState } from 'react';

const FORM_INICIAL = {
  placa: '',
  proprietario: '',
  apartamento: '',
  bloco: '',
  modelo: '',
  cor: '',
  vaga: '',
};

const REGEX_PLACA = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

function normalizarPlaca(valor) {
  return valor.toUpperCase().replace(/[\s-]/g, '');
}

export default function CadastroReserva({ reservas, vagaInicial, onCadastrar }) {
  const [form, setForm] = useState({
    ...FORM_INICIAL,
    vaga: vagaInicial || '',
  });
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (vagaInicial) {
      setForm((prev) => ({ ...prev, vaga: vagaInicial }));
    }
  }, [vagaInicial]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (erro) setErro('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setErro('');

    const placaFormatada = normalizarPlaca(form.placa);
    const vagaLimpa = form.vaga.trim();

    if (!REGEX_PLACA.test(placaFormatada)) {
      setErro('Placa inválida. Utilize o padrão ABC-1234 ou Mercosul ABC1D23.');
      return;
    }

    if (reservas.some((r) => normalizarPlaca(r.placa) === placaFormatada)) {
      setErro('Esta placa já está cadastrada em outra vaga.');
      return;
    }

    if (reservas.some((r) => String(r.vaga).trim() === vagaLimpa)) {
      setErro('Essa vaga já está ocupada. Escolha outra.');
      return;
    }

    const novaReserva = {
      id: Date.now(),
      placa: placaFormatada,
      proprietario: form.proprietario.trim(),
      apartamento: form.apartamento.trim(),
      bloco: form.bloco.trim(),
      modelo: form.modelo.trim(),
      cor: form.cor.trim(),
      vaga: vagaLimpa,
    };

    console.log('Dados da reserva cadastrada:', novaReserva);

    onCadastrar(novaReserva);
    setForm(FORM_INICIAL);
  }

  return (
    <section className="panel panel-form">
      <div className="panel-header">
        <div>
          <h2>Cadastro de Reserva</h2>
          <p>Informe os dados do veículo e da unidade para reservar a vaga.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="reserva-form">
        <div className="field">
          <label htmlFor="proprietario">Nome do proprietário</label>
          <input
            id="proprietario"
            name="proprietario"
            type="text"
            required
            placeholder="Ex: Maria Oliveira"
            value={form.proprietario}
            onChange={handleChange}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="apartamento">Número do apartamento</label>
            <input
              id="apartamento"
              name="apartamento"
              type="text"
              required
              placeholder="Ex: 205"
              value={form.apartamento}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="bloco">Bloco do apartamento</label>
            <input
              id="bloco"
              name="bloco"
              type="text"
              required
              placeholder="Ex: Bloco B"
              value={form.bloco}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="modelo">Modelo do veículo</label>
            <input
              id="modelo"
              name="modelo"
              type="text"
              required
              placeholder="Ex: Chevrolet Onix"
              value={form.modelo}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="cor">Cor do veículo</label>
            <input
              id="cor"
              name="cor"
              type="text"
              required
              placeholder="Ex: Branco"
              value={form.cor}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="placa">Placa do veículo</label>
            <input
              id="placa"
              name="placa"
              type="text"
              required
              maxLength={8}
              placeholder="Ex: ABC-1234 ou ABC1D23"
              value={form.placa}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="vaga">Número da vaga de estacionamento</label>
            <input
              id="vaga"
              name="vaga"
              type="text"
              required
              placeholder="Ex: 10"
              value={form.vaga}
              onChange={handleChange}
            />
          </div>
        </div>

        {erro && (
          <div className="alert-erro" role="alert">
            {erro}
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-block">
          Salvar
        </button>
      </form>
    </section>
  );
}
