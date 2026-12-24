# Portal Lucélia ADR

Portal institucional desenvolvido para aproximar **Lucélia Souto Matos**, Agente de Desenvolvimento Rural (ADR), de produtores rurais, trabalhadores, comunidades e pessoas interessadas nas ações de capacitação e desenvolvimento rural em **Araçuaí e região, no Vale do Jequitinhonha (MG)**.

A plataforma reúne informações sobre a atuação da ADR, cursos, notícias, atividades e um canal de contato. Também conta com um painel administrativo para gerenciar o conteúdo publicado no portal.

> **Objetivo do projeto:** facilitar o acesso à informação, divulgar oportunidades de formação profissional e fortalecer a conexão entre pessoas, comunidades e iniciativas voltadas ao desenvolvimento rural.

---

## Visão geral

O projeto é uma aplicação web full stack. O site público utiliza HTML, CSS e JavaScript, enquanto o servidor é desenvolvido em Node.js e Express. Os dados são armazenados em MySQL, com acesso ao banco feito pelo Prisma ORM.

### Funcionalidades

#### Portal público
- Apresentação institucional de Lucélia Souto Matos e de sua atuação como ADR.
- Seções sobre desenvolvimento rural, capacitação e atuação regional.
- Consulta de cursos e informações relacionadas.
- Publicação de notícias e atividades.
- Páginas individuais para conteúdos de cursos e notícias.
- Formulário para envio de mensagens.
- Layout responsivo para computadores e dispositivos móveis.

#### Painel administrativo
Acesso pela rota `/admin`.

- Autenticação administrativa, sem cadastro público.
- Visão geral do conteúdo.
- Cadastro, edição e exclusão de cursos.
- Cadastro, edição e exclusão de notícias.
- Gerenciamento de atividades.
- Biblioteca de mídia e envio de imagens.
- Consulta e gerenciamento das mensagens recebidas.
- Edição das configurações e informações institucionais do portal.

#### Segurança e infraestrutura
- Senhas administrativas protegidas com Argon2id.
- Sessões armazenadas no MySQL.
- Cookies de sessão com configurações de segurança.
- Limitação de tentativas de login.
- Cabeçalhos de segurança com Helmet.
- Validação de dados com Zod.
- Persistência de dados em MySQL por meio do Prisma.

---

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interações do site e do painel |
| Node.js | Ambiente de execução do servidor |
| Express | Servidor e API HTTP |
| MySQL | Banco de dados relacional |
| Prisma ORM | Modelagem e acesso ao banco |
| Argon2 | Hash de senhas |
| Zod | Validação de dados |
| Helmet | Cabeçalhos de segurança |
| express-session | Gerenciamento de sessões |
| Multer | Recebimento de arquivos |

---

## Estrutura do projeto

```text
Portal-Lucelia-ADR/
├── imagens/                  # Arquivos originais de imagem
├── prisma/
│   ├── migrations/           # Migrações do banco de dados
│   └── schema.prisma         # Modelagem do banco
├── public/
│   ├── admin/                # Interface do painel administrativo
│   ├── images/               # Imagens utilizadas no portal
│   ├── content.html          # Página de conteúdo individual
│   └── content.js            # Carregamento de conteúdo individual
├── scripts/
│   └── create-admin.js       # Criação/atualização do administrador
├── src/
│   ├── config/               # Configurações da aplicação
│   ├── controllers/          # Controladores
│   ├── middlewares/          # Autenticação e tratamento de erros
│   ├── routes/               # Rotas da API
│   ├── services/             # Regras e serviços
│   └── utils/                # Funções auxiliares
├── tests/                    # Testes automatizados
├── uploads/                  # Arquivos enviados pelo painel
├── index.html                # Página principal
├── script.js                 # JavaScript do site público
├── styles.css                # Estilos do site público
├── server.js                 # Inicialização do servidor
├── package.json
└── README.md
```

---

## Requisitos

Antes de executar o projeto, instale:

- **Node.js 20 ou superior**
- **npm**
- **MySQL 8.0 ou compatível com Prisma**
- Git (opcional, para clonar o repositório)

---

## Como executar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/Portal-Lucelia-ADR.git
cd Portal-Lucelia-ADR
```

Substitua `SEU-USUARIO` pelo nome da sua conta do GitHub.

### 2. Instale as dependências

```bash
npm install
```

### 3. Crie o banco de dados

No MySQL, crie um banco para o portal. Exemplo:

```sql
CREATE DATABASE portal_lucelia_adr
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Crie também um usuário específico para a aplicação e conceda a ele as permissões necessárias nesse banco. Evite utilizar o usuário root na aplicação.

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto. **Não publique esse arquivo no GitHub.**

Exemplo de configuração:

```env
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000

DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/portal_lucelia_adr"

SESSION_SECRET="COLOQUE_AQUI_UM_SEGREDO_ALEATORIO_COM_PELO_MENOS_32_CARACTERES"

ADMIN_EMAIL="admin@exemplo.com"
ADMIN_PASSWORD="DEFINA_UMA_SENHA_FORTE"
```

Troque os valores de exemplo pelas credenciais do seu ambiente. Gere um `SESSION_SECRET` aleatório e exclusivo. Se a senha do banco tiver caracteres especiais, faça a codificação adequada para uso na URL de conexão.

### 5. Gere o Prisma Client e aplique as migrações

```bash
npx prisma generate
npx prisma migrate deploy
```

### 6. Crie o usuário administrador

```bash
npm run admin:create
```

O comando utiliza `ADMIN_EMAIL` e `ADMIN_PASSWORD` definidos no `.env`. Não existe cadastro público de administradores.

### 7. Inicie o servidor

Para iniciar normalmente:

```bash
npm start
```

Para desenvolvimento com reinicialização automática:

```bash
npm run dev
```

Acesse no navegador:

- Portal: http://localhost:3000
- Painel administrativo: http://localhost:3000/admin

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor |
| `npm run dev` | Inicia em modo de desenvolvimento com Nodemon |
| `npm test` | Executa os testes automatizados |
| `npm run prisma:generate` | Gera o Prisma Client |
| `npm run prisma:migrate` | Aplica as migrações pendentes |
| `npm run admin:create` | Cria ou atualiza o usuário administrador |

---

## Banco de dados

A estrutura do banco é definida em `prisma/schema.prisma`. Entre os principais modelos estão:

- `AdminUser`: usuários administradores.
- `Course` e `CourseCategory`: cursos e categorias.
- `News` e `NewsCategory`: notícias e categorias.
- `Activity`: atividades realizadas.
- `Testimonial`: depoimentos.
- `SiteSettings`: configurações e informações institucionais.
- `ContactMessage`: mensagens enviadas pelo formulário.
- `Media`: metadados dos arquivos enviados.

A tabela de sessões é gerenciada pelo armazenamento de sessão conectado ao MySQL.

### Criar uma nova migração

Durante o desenvolvimento, depois de alterar o arquivo `prisma/schema.prisma`, crie uma migração com um nome descritivo:

```bash
npx prisma migrate dev --name descricao_da_alteracao
```

Revise e versione os arquivos gerados em `prisma/migrations/`. Em produção, aplique as migrações com:

```bash
npx prisma migrate deploy
```

---

## API

As principais rotas disponíveis incluem:

### Rotas públicas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/public` | Informações públicas do portal |
| GET | `/api/courses` | Lista cursos |
| GET | `/api/courses/:slug` | Consulta um curso |
| GET | `/api/news` | Lista notícias |
| GET | `/api/news/:slug` | Consulta uma notícia |
| GET | `/api/activities` | Lista atividades |
| POST | `/api/contact` | Envia uma mensagem de contato |

### Autenticação

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Realiza login |
| POST | `/api/auth/logout` | Encerra a sessão |
| GET | `/api/auth/me` | Consulta a sessão atual |

### Administração

As rotas administrativas exigem autenticação por sessão.

- `/api/admin/dashboard`
- `/api/admin/courses`
- `/api/admin/news`
- `/api/admin/activities`
- `/api/admin/media`
- `/api/admin/upload`
- `/api/admin/settings`
- `/api/admin/messages`

As operações disponíveis incluem consulta, criação, edição e exclusão, conforme o recurso.

---

## Arquivos enviados e armazenamento

Os arquivos enviados pelo painel são organizados em:

```text
uploads/
├── perfil/
├── cursos/
├── noticias/
├── atividades/
└── geral/
```

Os metadados dos arquivos são registrados no banco de dados. O diretório `uploads/` é destinado a arquivos gerados durante a execução e não deve ser tratado como substituto de um backup.

**Importante para produção:** confirme que o provedor de hospedagem oferece armazenamento persistente para esses arquivos. Em ambientes com várias instâncias, armazenamento local pode não ser compartilhado entre elas. Para esse cenário, utilize um serviço de armazenamento de objetos compatível e mantenha backups independentes.

---

## Publicação e hospedagem

O servidor utiliza a variável `PORT` fornecida pelo ambiente de hospedagem e pode ser iniciado com:

```bash
npm start
```

Para publicar em produção:

1. Configure as variáveis de ambiente no painel do provedor.
2. Configure o banco MySQL e a conexão segura exigida pelo provedor.
3. Gere o Prisma Client e aplique as migrações.
4. Crie o usuário administrador.
5. Configure `NODE_ENV=production`.
6. Defina `APP_URL` com a URL pública correta do portal.
7. Habilite HTTPS.
8. Verifique a persistência de `uploads/` e configure backups.
9. Teste login, cadastro de conteúdo, formulário de contato e envio de imagens no ambiente publicado.

### Square Cloud

O projeto contém orientações específicas para conexão MySQL com TLS na Square Cloud. Consulte a documentação oficial antes de configurar os certificados e as variáveis de conexão:

- [MySQL na Square Cloud](https://squarecloud.app/pt-br/learning/databases/what-is-mysql)
- [Prisma ORM: conexão MySQL com SSL/PKCS#12](https://help.squarecloud.app/pt-br/article/prismaorm-como-conectar-ao-mysql-sslp12-10bx1jo/)
- [Armazenamento local e Object Storage](https://squarecloud.app/pt-br/learning/storage/object-storage-vs-local-disk)

Certificados, chaves privadas, senhas e arquivos `.env` devem permanecer fora do repositório.

---

## Segurança

Antes de publicar ou disponibilizar o sistema:

- Nunca envie `.env`, senhas, tokens, certificados ou chaves privadas para o GitHub.
- Utilize senhas fortes e exclusivas para o banco e para o painel.
- Não compartilhe as credenciais administrativas.
- Utilize HTTPS em produção.
- Restrinja as permissões do usuário MySQL ao banco da aplicação.
- Faça backups do banco de dados e dos arquivos enviados.
- Revise as permissões e os conteúdos antes de disponibilizar o portal publicamente.

O `.gitignore` do projeto já ignora `.env`, dependências instaladas, uploads gerados e arquivos de certificados conhecidos. Mesmo assim, revise os arquivos antes de cada publicação. Se algum segredo já tiver sido enviado ao Git, apenas apagá-lo do último commit não é suficiente: revogue ou troque a credencial exposta.

---

## Testes

Execute os testes automatizados com:

```bash
npm test
```

Os testes que dependem de banco de dados ou de serviços externos devem ser executados em um ambiente devidamente configurado. A execução local dos testes não substitui a validação no ambiente de produção.

---

## Créditos e identidade institucional

Este portal foi desenvolvido para apoiar a comunicação e a divulgação do trabalho de Lucélia Souto Matos como Agente de Desenvolvimento Rural.

As referências ao Sistema FAEMG SENAR e o uso de marcas, fotografias e demais materiais institucionais devem respeitar as respectivas autorizações e diretrizes de identidade visual. A disponibilização do código no GitHub não concede automaticamente direitos sobre marcas, fotografias, textos ou materiais de terceiros.

---

## Licença

A licença deste repositório deve ser definida pelo responsável pelo projeto. **Enquanto não houver um arquivo `LICENSE`, não se deve presumir que o código esteja liberado para reutilização, cópia ou distribuição.**

Os direitos sobre marcas, logotipos, fotografias e conteúdos de terceiros permanecem com seus respectivos titulares, independentemente da licença escolhida para o código.

---

## Contato

Para dúvidas, sugestões ou informações sobre o portal, utilize os canais de contato oficiais divulgados pela responsável pelo projeto.

---

<p align="center">
  Desenvolvido para aproximar pessoas, conhecimento e oportunidades no meio rural.
</p>
