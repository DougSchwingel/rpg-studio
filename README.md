<p align="center">
  <img src="./public/logo.png" alt="RPG Studio" width="180">
</p>

<h1 align="center">RPG Studio</h1>

<p align="center">
  <strong>Seu universo, suas regras.</strong>
</p>

<p align="center">
  Plataforma web para criação, organização e gerenciamento de campanhas de RPG de mesa, desenvolvida como projeto de estudo e portfólio.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white&style=for-the-badge" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript&logoColor=white&style=for-the-badge" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white&style=for-the-badge" alt="Vite">
  <img src="https://img.shields.io/badge/Three.js-3D-000000?logo=threedotjs&logoColor=white&style=for-the-badge" alt="Three.js">
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white&style=for-the-badge" alt="CSS3">
  <img src="https://img.shields.io/badge/Status-Em%20desenvolvimento-C62828?style=for-the-badge" alt="Status">
</p>

## Sobre o projeto

O **RPG Studio** tem como objetivo reunir em uma única plataforma as principais ferramentas utilizadas por mestres e jogadores de RPG de mesa.

A proposta é oferecer um ambiente integrado para criação de personagens, gerenciamento de campanhas, organização de combates, exploração de mapas interativos, simulação de NPCs e comunicação entre jogadores.

O projeto está sendo desenvolvido de forma incremental, com foco em componentização, organização de código, escalabilidade, experiência do usuário e aprendizado de tecnologias modernas de desenvolvimento web.

## Funcionalidades

### Implementadas

- Identidade visual e logotipo autoral;
- Landing Page responsiva;
- Sistema de cores centralizado por variáveis CSS;
- Componentes React reutilizáveis;
- Navegação adaptável para dispositivos móveis;
- Menu hambúrguer interativo;
- Cards dinâmicos de funcionalidades;
- Indicadores de disponibilidade dos recursos;
- Estrutura inicial de páginas;
- Versionamento com Git.

### Planejadas

#### Autenticação e usuários

- Login e cadastro com e-mail e senha;
- Autenticação com Google;
- Autenticação com Discord;
- Recuperação de senha;
- Gerenciamento de perfil;
- Proteção de rotas privadas;
- Personalização de temas.

#### Fichas de personagens

- Cadastro e gerenciamento de personagens;
- Suporte a diferentes sistemas de RPG;
- Modelos de fichas definidos em JSON;
- Atributos, perícias e recursos;
- Gerenciamento de inventário;
- Importação e exportação de personagens;
- Integração com campanhas e combates.

#### Campanhas

- Criação e gerenciamento de campanhas;
- Convites para jogadores;
- Diferenciação entre mestre e jogador;
- Organização de sessões;
- Anotações e informações narrativas;
- Gerenciamento dos personagens participantes.

#### Combates

- Rolagem virtual de dados;
- Controle de iniciativa;
- Gerenciamento de turnos;
- Controle de vida e recursos;
- Condições e efeitos;
- Integração com fichas de personagens.

#### Mapas interativos

- Visualização de ambientes 2D e 3D;
- Posicionamento de personagens;
- Movimentação de entidades;
- Controle de visualização pelo mestre;
- Construção de ambientes;
- Integração com encontros e combates.

#### Simulação de NPCs

- Comportamentos automatizados;
- Patrulhamento de áreas;
- Perseguição de alvos;
- Investigação de acontecimentos;
- Comportamentos defensivos e evasivos;
- Simulação de movimentação;
- Configuração de comportamentos pelo mestre.

#### Comunicação

- Chamadas de voz;
- Chamadas de vídeo;
- Compartilhamento de tela;
- Comunicação privada entre participantes;
- Integração das chamadas com as campanhas.

## Tecnologias

### Ambiente atual

| Tecnologia   | Uso                                 |
| ------------ | ----------------------------------- |
| React        | Desenvolvimento da interface        |
| TypeScript   | Linguagem principal e tipagem       |
| Vite         | Build e servidor de desenvolvimento |
| CSS3         | Estilização e responsividade        |
| Lucide React | Biblioteca de ícones                |
| Fontsource   | Gerenciamento de fontes locais      |
| Git          | Controle de versão                  |
| GitHub       | Hospedagem do código-fonte          |

### Dependências preparadas para expansão

| Tecnologia        | Uso planejado                            |
| ----------------- | ---------------------------------------- |
| React Router      | Navegação entre páginas                  |
| Three.js          | Renderização de ambientes 3D             |
| React Three Fiber | Integração entre React e Three.js        |
| Drei              | Componentes auxiliares para ambientes 3D |
| Zustand           | Gerenciamento de estados globais         |

### Infraestrutura planejada

| Tecnologia    | Uso planejado                                |
| ------------- | -------------------------------------------- |
| Supabase      | Banco de dados, autenticação e armazenamento |
| PostgreSQL    | Persistência de dados relacionais            |
| LiveKit       | Comunicação em tempo real                    |
| Vercel        | Hospedagem da aplicação                      |
| Google OAuth  | Autenticação social                          |
| Discord OAuth | Autenticação social                          |

## Roadmap

O desenvolvimento das funcionalidades principais seguirá uma ordem incremental, permitindo que cada módulo utilize os recursos construídos anteriormente.

| Etapa | Módulo                                | Status             |
| ----- | ------------------------------------- | ------------------ |
| 00    | Identidade visual e Landing Page      | Concluído          |
| 01    | Autenticação e estrutura da aplicação | Em desenvolvimento |
| 02    | Fichas de personagens                 | Planejado          |
| 03    | Campanhas                             | Planejado          |
| 04    | Combates                              | Planejado          |
| 05    | Mapas interativos                     | Planejado          |
| 06    | Simulação de NPCs                     | Planejado          |
| 07    | Chamadas integradas                   | Planejado          |

## Arquitetura

A aplicação está sendo estruturada com componentes reutilizáveis e separação de responsabilidades.

### Estrutura atual

```text
rpg-studio/
├── public/
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Header.css
│   │   ├── Footer.tsx
│   │   ├── Footer.css
│   │   ├── FeatureCard.tsx
│   │   └── FeatureCard.css
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Home.css
│   │   ├── Login.tsx
│   │   ├── Login.css
│   │   ├── Register.tsx
│   │   ├── Register.css
│   │   ├── ForgotPassword.tsx
│   │   ├── ForgotPassword.css
│   │   ├── Dashboard.tsx
│   │   └── Dashboard.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts
```

### Decisões de arquitetura

- Componentes visuais devem ser reutilizáveis.
- As páginas devem possuir responsabilidades bem definidas.
- Cores e tipografia devem ser centralizadas por variáveis CSS.
- A interface pública, autenticação e área interna devem possuir layouts independentes.
- Os sistemas de RPG devem possuir modelos de fichas independentes.
- A definição das fichas deve ser separada dos dados dos personagens.
- Mecânicas específicas poderão possuir módulos próprios.
- Informações sensíveis não devem ser armazenadas no repositório.
- Novas funcionalidades devem ser desenvolvidas de forma modular.

## Sistemas de RPG

O RPG Studio pretende oferecer suporte a diferentes sistemas por meio de modelos de fichas pré-cadastrados.

Inicialmente, estão sendo considerados:

- Ordem Paranormal;
- Dungeons & Dragons 5e;
- Tormenta20;
- Call of Cthulhu;
- Cyberpunk RED;
- Sistemas autorais.

A estrutura planejada utiliza arquivos JSON para definir atributos, perícias, recursos e campos específicos de cada sistema.

```text
systems/
├── ordem-paranormal.json
├── dnd5e.json
├── tormenta20.json
├── call-of-cthulhu.json
├── cyberpunk-red.json
└── custom.json
```

A inclusão de sistemas e conteúdos oficiais estará sujeita às respectivas licenças e permissões de utilização.

## Simulação de NPCs

Um dos diferenciais planejados para o RPG Studio é a possibilidade de simular comportamentos de personagens não jogáveis dentro dos mapas.

A proposta inicial considera uma inteligência baseada em estados e regras de comportamento.

| Comportamento | Descrição                              |
| ------------- | -------------------------------------- |
| Guarda fixo   | Permanece em uma posição definida      |
| Patrulheiro   | Percorre uma área ou rota estabelecida |
| Investigador  | Verifica acontecimentos próximos       |
| Caçador       | Procura e persegue alvos               |
| Defensivo     | Protege uma posição ou entidade        |
| Medroso       | Evita ameaças e situações de risco     |

O objetivo é permitir que o mestre configure comportamentos e simule acontecimentos sem precisar controlar manualmente cada NPC.

## Interface

A identidade visual do projeto utiliza uma estética escura, denominada Carbon, com detalhes cartográficos e referências visuais ao universo de RPG.

### Características

- Tema escuro;
- Cor de destaque personalizável planejada;
- Tipografia Cinzel e Poppins;
- Logotipo autoral;
- Elementos geométricos em SVG;
- Layout responsivo;
- Ícones padronizados;
- Componentes com estados visuais dinâmicos.

### Paleta de cores

| Elemento          | Cor       |
| ----------------- | --------- |
| Fundo principal   | `#121214` |
| Fundo secundário  | `#19191C` |
| Superfícies       | `#222226` |
| Campos de entrada | `#2A2A2E` |
| Bordas            | `#38383E` |
| Texto principal   | `#F2F2F3` |
| Texto secundário  | `#A1A1AA` |
| Destaque          | `#C62828` |

## Executando o projeto

### Pré-requisitos

- Node.js;
- npm;
- Git.

Clone o repositório:

```bash
git clone https://github.com/DougSchwingel/rpg-studio.git
cd rpg-studio
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Para disponibilizar o servidor na rede local:

```bash
npm run dev -- --host 0.0.0.0
```

### Build de produção

```bash
npm run build
```

### Visualizar o build

```bash
npm run preview
```

### Verificação de código

```bash
npm run lint
```

## Versionamento

O projeto utiliza Git e segue a proposta de organização de commits baseada em Conventional Commits.

| Prefixo  | Finalidade                   |
| -------- | ---------------------------- |
| feat     | Novas funcionalidades        |
| fix      | Correção de problemas        |
| refactor | Reestruturação de código     |
| style    | Formatação de código         |
| docs     | Documentação                 |
| chore    | Configurações e dependências |
| test     | Testes                       |

## Status do projeto

> Em desenvolvimento — versão inicial v0.1.0-alpha.

O desenvolvimento do RPG Studio foi iniciado em novembro de 2026.

A identidade visual, estrutura inicial do frontend e Landing Page responsiva estão concluídas.

O próximo estágio consiste na implementação das rotas, telas de autenticação e integração com o Supabase, preparando a aplicação para o desenvolvimento do primeiro módulo funcional: fichas de personagens.

## Autor

**Douglas Schwingel**

Projeto autoral desenvolvido para estudo, aprendizado e portfólio profissional.

[GitHub](https://github.com/DougSchwingel)

---

<p align="center">
  <strong>RPG Studio — Seu universo, suas regras.</strong>
</p>
