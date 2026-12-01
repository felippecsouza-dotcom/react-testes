# Controle de Estacionamento — ReactJS

Aplicação front-end em **ReactJS** (Vite) para controle de reservas de vagas de estacionamento de um condomínio.

## Telas Implementadas

1. **Vagas Cadastradas**: lista todas as reservas ativas (com dados fictícios iniciais), barra de pesquisa e ação para liberar a vaga.
2. **Vagas Disponíveis**: exibe todas as vagas livres do condomínio (1 a 20) com botão direto para preencher a reserva.
3. **Cadastro de Reserva**: formulário com validação dos 7 campos obrigatórios (placa, proprietário, apartamento, bloco, modelo, cor e número da vaga). Ao salvar, exibe os dados no `console.log` e abre um pop-up de confirmação (`Cadastro realizado com sucesso!`).

## Como executar no VS Code

1. Extraia o arquivo `.zip` e abra a pasta `estacionamento-condominio-react` no **VS Code**.
2. Abra o terminal integrado (`Ctrl + '`).
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Execute o projeto:
   ```bash
   npm run dev
   ```
5. Abra no navegador o endereço mostrado no terminal (ex: `http://localhost:5173`).
