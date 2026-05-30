# Criatório Sergipe

Sistema completo de gerenciamento de aviário com backend ASP.NET Core e frontend React + Vite.

## Estrutura

- `backend/` - API ASP.NET Core (.NET 8)
- `frontend/` - SPA React + Vite + TailwindCSS
- `aviario.db` - banco de dados SQLite gerado automaticamente no backend

## Dependências

- Backend: .NET 8, Entity Framework Core, SQLite, JWT, Swagger
- Frontend: React, React Router DOM, Axios, jsPDF, react-d3-tree, TailwindCSS

## Como rodar

### Backend

1. Abra o terminal em `aviario-system/backend`
2. Execute:
   ```bash
   dotnet restore
   dotnet build
   dotnet run
   ```
3. A API estará disponível em `https://localhost:7271` ou `http://localhost:5000`.
4. Ao iniciar, o EF Core irá aplicar automaticamente as migrações e criar `aviario.db`.

### Frontend

1. Abra o terminal em `aviario-system/frontend`
2. Execute:
   ```bash
   npm install
   npm run dev
   ```
3. O frontend será aberto em `http://localhost:4173`.

### Banco de dados SQLite

- O arquivo `aviario.db` será criado automaticamente quando o backend for executado.
- Se quiser recriar o banco, apague `aviario.db` e reinicie o backend.

### Login

- Usuário: `admin@sergipe.local`
- Senha: `Criatorio123!`

### Como gerar .EXE no futuro com Electron

1. Adicione Electron ao projeto frontend:
   ```bash
   npm install electron electron-builder --save-dev
   ```
2. Crie um arquivo `main.js` para iniciar o navegador Electron.
3. Atualize `package.json` com scripts de build:
   ```json
   "scripts": {
     "electron:dev": "electron .",
     "electron:build": "electron-builder"
   }
   ```
4. Use `electron-builder` para gerar executáveis para Windows, macOS ou Linux.

> O backend pode permanecer como API local ou ser empacotado separadamente, e o frontend React será a UI embarcada no Electron.
