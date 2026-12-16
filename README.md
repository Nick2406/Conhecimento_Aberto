# Conhecimento Aberto (ODS 4) — MVP

Plataforma digital web gratuita para compartilhamento e acesso a materiais educacionais, exercícios com gabarito e resolução de dúvidas entre professores e estudantes.

Projeto acadêmico desenvolvido no curso de **Ciência da Computação da Universidade do Distrito Federal (UnDF)**, alinhado ao **Objetivo de Desenvolvimento Sustentável 4 (ODS 4 — Educação de Qualidade)** da ONU.

---

## Objetivo do MVP

Esta versão corresponde ao **Protótipo Funcional (MVP — Menção 3)** da plataforma, demonstrando o fluxo completo de navegação, autenticação por perfil e interação entre estudantes e professores utilizando dados simulados em memória.

---

## Funcionalidades Contempladas (Dentro do Escopo)

- **Página Inicial (`/`):** Apresentação da plataforma e atalhos para login/cadastro e biblioteca de materiais.
- **Login e Cadastro (`/login`):** Acesso com seleção de perfil (**Estudante** ou **Professor**) e redirecionamento automático.
- **Área de Materiais Educacionais (`/materiais`):** Organização por disciplina e categoria (Apostila, Resumo, Lista de Exercícios), barra de pesquisa em tempo real e simulação de download.
- **Área do Estudante (`/estudante`):** Acesso rápido aos materiais, exercícios de fixação com visualização de gabarito e publicação de dúvidas por disciplina.
- **Área do Professor (`/professor`):** Publicação de novos materiais didáticos, gerenciamento (exclusão) de conteúdos publicados e resposta às dúvidas enviadas pelos estudantes.

### Itens Fora do Escopo do MVP
Conforme definido no Plano de Gerenciamento do Projeto, não fazem parte desta entrega: aplicativo móvel nativo, assistente de inteligência artificial, correção automática de exercícios (mantendo-se apenas o gabarito), conferências ao vivo, análise de desempenho de alunos, recursos de monetização e recomendação inteligente.

---

## Tecnologias Utilizadas

- **React** (construção da interface em componentes)
- **Vite** (ambiente de desenvolvimento e empacotamento)
- **React Router DOM** (`react-router-dom`) para navegação entre páginas (SPA)
- **Context API** (`AppContext`) para gerenciamento de estado global e dados simulados (mocks)
- **CSS3** com variáveis globais (`:root`) em paleta azul e branco
