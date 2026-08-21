# Sistema de Login e Autenticação Completo 🔐

Um sistema de autenticação full-stack desenvolvido com foco em segurança e usabilidade, contemplando registro de usuários, controle de sessão, limitação de tentativas de login e edição segura de perfil.

## 🚀 Tecnologias Utilizadas

**Backend:**
* [NestJS](https://nestjs.com/) - Framework Node.js para construção de backends.
* [TypeScript](https://www.typescriptlang.org/) - Tipagem estática para maior segurança.
* [Supabase](https://supabase.com/) (Local) - Banco de dados PostgreSQL e serviço de autenticação.

**Frontend:**
* [Vite](https://vitejs.dev/) - Ferramenta de build para o frontend.
* [TypeScript](https://www.typescriptlang.org/) / HTML / CSS - Construção da interface (SPA).

## ✨ Funcionalidades

* **Criação de Conta:** Validação de formulário com verificação de senhas idênticas.
* **Autenticação Segura:** Login com proteção e limitação (bloqueio após 3 tentativas falhas).
* **Gestão de Sessão (JWT):** Armazenamento de token e proteção de rotas no backend.
* **Painel do Usuário:** Interface dinâmica exibindo os dados autenticados.
* **Edição de Perfil:** Atualização de e-mail e senha pelo painel.
* **Logout de Segurança:** Invalidação automática de sessão ao alterar a senha.

---

## 🛠️ Como rodar o projeto na sua máquina

### 1. Pré-requisitos
Certifique-se de ter instalado:
* [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (necessário para rodar o Supabase localmente. Deve estar aberto e rodando).

### 2. Instalação
Abra o terminal e instale as dependências nas duas pastas do projeto:

```bash
# Na pasta do backend:
npm install
```
```bash
# Na pasta do frontend:
npm install
```
### 3. Configurando o Banco de Dados (Supabase)
O projeto utiliza uma instância local do Supabase via Docker. Para inicializá-la, abra o terminal na pasta do backend e rode:

```bash
npx supabase start
```
Na primeira execução, o Docker baixará as imagens. Ao finalizar, o terminal exibirá as chaves de API locais (API URL, anon key e service_role key).

### 4. Variáveis de Ambiente
Na pasta do backend, faça uma cópia do arquivo .env.example e renomeie-a para .env.

Preencha o .env com os valores gerados no terminal pelo passo anterior:

Fragmento do código
```bash
SUPABASE_URL="sua_api_url_gerada_aqui"
SUPABASE_KEY="sua_anon_key_gerada_aqui"
SUPABASE_SECRET="sua_service_role_key_gerada_aqui"
```
### 5. Iniciando a Aplicação
Com tudo configurado, inicie os servidores:

Terminal 1 (Backend):

```bash
# Dentro da pasta backend
npm run start:dev
```
Terminal 2 (Frontend):

```bash
# Dentro da pasta frontend
npm run dev
```
Abra o link gerado no terminal do frontend (geralmente http://localhost:5173) no seu navegador para utilizar o sistema!

Desenvolvido por Kayke.
