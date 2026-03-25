# No-Code Platform

Uma plataforma no-code para criar fluxos de trabalho e rotas de forma visual, utilizando um editor de fluxo com nós personalizados.

## Funcionalidades

- **Editor de Fluxo Visual**: Interface drag-and-drop para construir fluxos com nós como Condicional, Banco de Dados, Requisição HTTP, Transformação, Atraso e Resposta.
- **Autenticação**: Sistema de login integrado.
- **API Backend**: Construída com NestJS, utilizando TypeORM para persistência e Kafka para comunicação assíncrona.
- **Frontend Web**: Aplicação React com Vite, utilizando React Flow para o editor visual.
- **Banco de Dados**: PostgreSQL para armazenamento de dados.
- **Mensageria**: Redpanda (compatível com Kafka) para processamento de mensagens.

## Tecnologias Utilizadas

- **Backend (API)**: NestJS, TypeScript, TypeORM, KafkaJS
- **Frontend (Web)**: React, TypeScript, Vite, React Flow, Tailwind CSS, Lucide React
- **Banco de Dados**: PostgreSQL
- **Mensageria**: Redpanda (Kafka)
- **Ferramentas**: Docker, Docker Compose, Bun

## Pré-requisitos

- Node.js (versão 18 ou superior)
- Docker e Docker Compose
- Bun (opcional, mas recomendado para desenvolvimento)

## Instalação

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd no-code-plataform
   ```

2. Instale as dependências:
   ```bash
   npm install
   # ou
   bun install
   ```

## Como Executar

1. Inicie os serviços de infraestrutura (PostgreSQL e Redpanda):
   ```bash
   npm run docker:up
   # ou
   bun run docker:up
   ```

2. Em terminais separados, inicie a API e o frontend:
   ```bash
   # Terminal 1: API
   npm run dev:api
   # ou
   bun run dev:api

   # Terminal 2: Web
   npm run dev:web
   # ou
   bun run dev:web
   ```

3. Acesse a aplicação:
   - Frontend: http://localhost:5173 (porta padrão do Vite)
   - API: http://localhost:3000 (porta padrão do NestJS)

## Estrutura do Projeto

- `apps/api/`: Backend NestJS
- `apps/web/`: Frontend React
- `packages/`: Pacotes compartilhados (se houver)
- `docker-compose.yml`: Configuração dos serviços Docker

## Scripts Disponíveis

- `npm run dev:api`: Inicia o servidor de desenvolvimento da API
- `npm run dev:web`: Inicia o servidor de desenvolvimento do frontend
- `npm run docker:up`: Inicia os containers Docker
- `npm run docker:down`: Para os containers Docker

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.