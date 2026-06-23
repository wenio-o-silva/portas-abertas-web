# Portas Abertas Web

Este é o projeto Front-End em React (utilizando Vite) do sistema Portas Abertas.

## Pré-requisitos
Antes de começar, certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina. 

## Como rodar o projeto

1. **Abra o terminal na pasta do projeto**

2. **Instale as dependências**
   Execute o comando abaixo para instalar todas as bibliotecas necessárias:
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   Após a instalação das dependências, rode o comando:
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**
   Por padrão, o Vite iniciará o projeto na porta 5173. Abra seu navegador e acesse:
   [http://localhost:5173](http://localhost:5173)

---

**Nota:** Lembre-se de que o back-end da aplicação deve estar rodando (geralmente na porta 3000) para que a comunicação com a API (como rotas de login) funcione corretamente.

## Arquitetura do Projeto

```text
src/
├── assets/
│   ├── images/
│   └── styles/
├── components/
│   ├── common/
│   │   ├── Button/
│   │   ├── Input/
│   │   └── Modal/
│   ├── layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   └── AdminSidebar/
│   └── features/
│       ├── InstitutionCard/
│       └── SearchFilter/
├── contexts/
│   └── AuthContext.js
├── hooks/
│   └── useAuth.js
├── pages/
│   ├── public/
│   │   ├── Home/
│   │   ├── InstitutionsList/
│   │   ├── InstitutionDetails/
│   │   └── RegistrationRequest/
│   └── admin/
│       ├── Login/
│       ├── Dashboard/
│       ├── ManageInstitutions/
│       ├── EditInstitution/
│       ├── ManageUsers/
│       └── ManageRequests/
├── routes/
│   ├── index.js
│   ├── PublicRoutes.js
│   └── PrivateRoutes.js
├── services/
│   ├── api.js
│   ├── authService.js
│   └── institutionService.js
└── utils/
    ├── formatters.js
    └── validators.js
```
