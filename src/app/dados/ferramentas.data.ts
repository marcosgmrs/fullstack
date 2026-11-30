// =====================================================================
//  A pilha: as ferramentas que estão em produção nos sistemas que dão
//  origem ao curso, agrupadas pela camada em que trabalham.
//  `onde` diz em qual sistema cada uma é usada de verdade.
//  Os links são conferidos toda semana pelo GitHub Actions
//  (.github/workflows/links.yml → scripts/verificar-links.mjs).
// =====================================================================

export type Categoria = 'front' | 'api' | 'dados' | 'integracoes' | 'entrega' | 'qualidade';

export interface Ferramenta {
  nome: string;
  descricao: string;
  link: string;
  categoria: Categoria;
  /** Em quais sistemas reais ela é usada */
  onde: string;
  /** Usada para construir e manter este próprio site */
  nesteSite?: boolean;
}

export const CATEGORIAS: { id: Categoria; titulo: string; descricao: string }[] = [
  {
    id: 'front',
    titulo: 'Front-end',
    descricao: 'O que roda no navegador: telas, rotas, estado e mapas.',
  },
  {
    id: 'api',
    titulo: 'API',
    descricao: 'A porteira: regras de negócio, permissões, validação e integrações.',
  },
  {
    id: 'dados',
    titulo: 'Dados',
    descricao: 'Onde a informação mora, como evolui e como é tratada.',
  },
  {
    id: 'integracoes',
    titulo: 'Integrações e login',
    descricao: 'Sistemas com que a API conversa, sempre do lado do servidor.',
  },
  {
    id: 'entrega',
    titulo: 'Automação e entrega',
    descricao: 'Do commit ao ar: containers, agendamentos, CI e hospedagem.',
  },
  {
    id: 'qualidade',
    titulo: 'Qualidade',
    descricao: 'Para conferir o que foi feito, inclusive o que a IA escreveu.',
  },
];

export const FERRAMENTAS: Ferramenta[] = [
  // Front-end
  {
    nome: 'Angular',
    descricao:
      'Framework do front da intranet e deste site: componentes standalone, signals e sem zone.js.',
    link: 'https://angular.dev/',
    categoria: 'front',
    onde: 'intranet · sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'TypeScript',
    descricao: 'JavaScript com tipos. A mesma linguagem no front e na API da intranet.',
    link: 'https://www.typescriptlang.org/',
    categoria: 'front',
    onde: 'intranet · sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'React',
    descricao: 'Biblioteca de interface do portal do OPI-RJ, com Vite no desenvolvimento.',
    link: 'https://react.dev/',
    categoria: 'front',
    onde: 'OPI-RJ',
  },
  {
    nome: 'Leaflet',
    descricao: 'Mapas interativos leves. Desenha os 92 municípios do estado no portal do OPI-RJ.',
    link: 'https://leafletjs.com/',
    categoria: 'front',
    onde: 'OPI-RJ',
  },

  // API
  {
    nome: 'NestJS',
    descricao:
      'Framework Node para APIs organizadas em módulos, com guards e decorators para as regras de acesso.',
    link: 'https://nestjs.com/',
    categoria: 'api',
    onde: 'intranet',
  },
  {
    nome: 'FastAPI',
    descricao: 'Framework Python para APIs, com validação e documentação OpenAPI automáticas.',
    link: 'https://fastapi.tiangolo.com/',
    categoria: 'api',
    onde: 'OPI API',
  },
  {
    nome: 'Pydantic',
    descricao: 'Modelos Python que validam os dados e viram o contrato da API.',
    link: 'https://docs.pydantic.dev/',
    categoria: 'api',
    onde: 'OPI API',
  },
  {
    nome: 'Node.js',
    descricao: 'O JavaScript fora do navegador: roda a API da intranet e os scripts de build.',
    link: 'https://nodejs.org/',
    categoria: 'api',
    onde: 'intranet · sites os.eti.br',
    nesteSite: true,
  },

  // Dados
  {
    nome: 'PostgreSQL',
    descricao: 'O banco relacional da intranet, com migrações em SQL e backup diário.',
    link: 'https://www.postgresql.org/',
    categoria: 'dados',
    onde: 'intranet',
  },
  {
    nome: 'Drizzle ORM',
    descricao: 'Consultas tipadas em TypeScript sem geração de código e migrações SQL legíveis.',
    link: 'https://orm.drizzle.team/',
    categoria: 'dados',
    onde: 'intranet',
  },
  {
    nome: 'PGlite',
    descricao:
      'PostgreSQL em WebAssembly. Sobe a API em desenvolvimento sem instalar banco nem Docker.',
    link: 'https://pglite.dev/',
    categoria: 'dados',
    onde: 'intranet',
  },
  {
    nome: 'pandas',
    descricao:
      'Biblioteca Python para ler, limpar e cruzar planilhas e tabelas de fontes públicas.',
    link: 'https://pandas.pydata.org/',
    categoria: 'dados',
    onde: 'OPI API',
  },

  // Integrações e login
  {
    nome: 'JWT',
    descricao:
      'Token assinado que carrega a sessão. Na intranet, vai num cookie httpOnly que o JavaScript não lê.',
    link: 'https://jwt.io/introduction',
    categoria: 'integracoes',
    onde: 'intranet',
  },
  {
    nome: 'GLPI',
    descricao:
      'Sistema de chamados e inventário de TI. A intranet abre e acompanha chamados pela API dele.',
    link: 'https://glpi-project.org/',
    categoria: 'integracoes',
    onde: 'intranet',
  },
  {
    nome: 'Zabbix',
    descricao: 'Monitoramento de servidores e rede, consultado pela API JSON-RPC.',
    link: 'https://www.zabbix.com/',
    categoria: 'integracoes',
    onde: 'intranet',
  },
  {
    nome: 'Stirling-PDF',
    descricao:
      'Ferramentas de PDF auto-hospedadas. Os arquivos não saem da rede: tudo roda num container interno.',
    link: 'https://github.com/Stirling-Tools/Stirling-PDF',
    categoria: 'integracoes',
    onde: 'intranet',
  },

  // Automação e entrega
  {
    nome: 'Docker Compose',
    descricao: 'Descreve e sobe o sistema inteiro (Nginx, API, banco, backup) com um comando.',
    link: 'https://docs.docker.com/compose/',
    categoria: 'entrega',
    onde: 'intranet',
  },
  {
    nome: 'Nginx',
    descricao: 'Servidor web na frente de tudo: entrega o front e repassa /api para a API.',
    link: 'https://nginx.org/',
    categoria: 'entrega',
    onde: 'intranet',
  },
  {
    nome: 'GitHub Actions',
    descricao:
      'CI a cada push e agendador das coletas da OPI API, sem servidor próprio para manter.',
    link: 'https://github.com/features/actions',
    categoria: 'entrega',
    onde: 'OPI API · sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'Vercel',
    descricao: 'Hospedagem dos sites estáticos, com CSP no vercel.json e middleware na borda.',
    link: 'https://vercel.com/',
    categoria: 'entrega',
    onde: 'OPI-RJ · sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'Render',
    descricao:
      'Hospedagem da OPI API. O plano gratuito dorme sem uso, e o portal foi feito para lidar com isso.',
    link: 'https://render.com/',
    categoria: 'entrega',
    onde: 'OPI API',
  },
  {
    nome: 'esbuild',
    descricao: 'Empacotador rápido. Gera o middleware da Vercel num arquivo só, conferido pelo CI.',
    link: 'https://esbuild.github.io/',
    categoria: 'entrega',
    onde: 'sites os.eti.br',
    nesteSite: true,
  },

  // Qualidade
  {
    nome: 'Vitest',
    descricao: 'Testes de serviços, do middleware e do contrato do conteúdo deste site.',
    link: 'https://vitest.dev/',
    categoria: 'qualidade',
    onde: 'sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'pytest',
    descricao:
      'Testes em Python. Na OPI API, conferem o contrato das rotas sobre dados de exemplo.',
    link: 'https://docs.pytest.org/',
    categoria: 'qualidade',
    onde: 'OPI API',
  },
  {
    nome: 'axe',
    descricao: 'Motor de testes de acessibilidade. Todas as páginas daqui passam sem violações.',
    link: 'https://github.com/dequelabs/axe-core',
    categoria: 'qualidade',
    onde: 'intranet · sites os.eti.br',
    nesteSite: true,
  },
  {
    nome: 'Claude Code',
    descricao:
      'Agente de código que lê o CLAUDE.md do projeto, edita, testa e faz commits. Ajudou a escrever estes sistemas.',
    link: 'https://claude.com/product/claude-code',
    categoria: 'qualidade',
    onde: 'todos',
    nesteSite: true,
  },
  {
    nome: 'Playwright',
    descricao:
      'Testes de ponta a ponta num navegador de verdade, com seletores por papel e rótulo.',
    link: 'https://playwright.dev/',
    categoria: 'qualidade',
    onde: 'tendência de mercado',
  },
  {
    nome: 'OpenTelemetry',
    descricao:
      'Padrão aberto para logs, métricas e rastros. Instrumenta uma vez e envia para qualquer ferramenta.',
    link: 'https://opentelemetry.io/',
    categoria: 'qualidade',
    onde: 'tendência de mercado',
  },
  {
    nome: 'OpenAPI',
    descricao: 'Especificação do contrato da API, de onde o front pode gerar os próprios tipos.',
    link: 'https://www.openapis.org/',
    categoria: 'api',
    onde: 'tendência de mercado',
  },
  {
    nome: 'pgvector',
    descricao: 'Extensão do PostgreSQL para guardar embeddings e buscar por significado (RAG).',
    link: 'https://github.com/pgvector/pgvector',
    categoria: 'dados',
    onde: 'tendência de mercado',
  },
  {
    nome: 'Kubernetes',
    descricao: 'Orquestrador de containers: réplicas, atualização sem parada e escala automática.',
    link: 'https://kubernetes.io/',
    categoria: 'entrega',
    onde: 'tendência de mercado',
  },
  {
    nome: 'OpenID Connect',
    descricao: 'Padrão de login por provedor de identidade: a aplicação nunca vê a senha.',
    link: 'https://openid.net/developers/how-connect-works/',
    categoria: 'integracoes',
    onde: 'tendência de mercado',
  },
];
