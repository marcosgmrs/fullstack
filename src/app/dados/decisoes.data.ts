// =====================================================================
//  Decisões de arquitetura, no formato de um ADR curto: o contexto que
//  forçou a escolha, o que foi decidido e o preço pago por isso.
//  Todas vieram de sistemas em produção. Dados puros, conferidos por
//  conteudo.spec.ts (cada decisão aponta para uma aula que existe).
// =====================================================================

export interface Decisao {
  /** Slug estável: vira âncora em /decisoes#slug */
  id: string;
  titulo: string;
  origem: string;
  contexto: string;
  decisao: string;
  consequencias: string[];
  /** Aula que aprofunda o assunto */
  aula: string;
}

export const DECISOES: Decisao[] = [
  {
    id: 'navegador-so-fala-com-a-api',
    titulo: 'O navegador só fala com a API',
    origem: 'Intranet SEDSODH',
    contexto:
      'A intranet integra Active Directory, GLPI, Zabbix e um servidor de PDF, todos com credenciais e endereços internos.',
    decisao:
      'Nenhum sistema interno é chamado pelo navegador. A API é a única porta: guarda as credenciais, aplica as permissões e registra a auditoria.',
    consequencias: [
      'Credenciais e endereços internos nunca chegam ao navegador.',
      'Toda integração precisa de uma rota na API, o que dá mais trabalho no começo.',
      'Trocar a versão de um sistema integrado afeta só a API.',
    ],
    aula: '3-2',
  },
  {
    id: 'mesma-linguagem-dos-dois-lados',
    titulo: 'TypeScript no front e na API da intranet',
    origem: 'Intranet SEDSODH',
    contexto:
      'Sistema interno com muitas regras de negócio, mantido por uma equipe pequena que já usa Angular.',
    decisao:
      'Angular no front e NestJS na API, os dois em TypeScript, no mesmo repositório (monorepo).',
    consequencias: [
      'Uma pessoa consegue mudar a tela e a rota no mesmo commit.',
      'Os conceitos se repetem (injeção de dependência, decorators, módulos).',
      'Para dados e planilhas, outra pilha pode ser melhor: a OPI API usa Python.',
    ],
    aula: '3-4',
  },
  {
    id: 'toda-rota-exige-login',
    titulo: 'Toda rota exige login, a não ser que diga o contrário',
    origem: 'Intranet SEDSODH',
    contexto:
      'Esquecer um guard numa rota nova é fácil e silencioso: ninguém percebe até o dado vazar.',
    decisao:
      'Um guard global exige sessão em todas as rotas. As exceções são explícitas, com @Publica() ou @Leitura(), e a leitura sem login só vale para IPs de rede privada.',
    consequencias: [
      'O padrão é o caminho seguro: esquecer algo resulta em 401, não em vazamento.',
      'Cada exceção fica visível no código, em cima da rota.',
      'Testes precisam simular uma sessão para quase tudo.',
    ],
    aula: '5-2',
  },
  {
    id: 'sem-senha-guardada',
    titulo: 'Login pelo Active Directory, sem guardar senha',
    origem: 'Intranet SEDSODH',
    contexto:
      'Os servidores já têm conta no AD. Criar outra senha seria mais um cadastro para manter e mais um risco de vazamento.',
    decisao:
      'A API confere a senha fazendo bind no AD por LDAPS e descarta em seguida. Papel e módulos vêm dos grupos do AD.',
    consequencias: [
      'Mesma senha do Windows; desligar a conta no AD encerra o acesso.',
      'Sem tabela de senhas para proteger.',
      'Se o AD estiver fora do ar, ninguém entra. A conta de emergência fica documentada.',
    ],
    aula: '7-1',
  },
  {
    id: 'token-em-cookie-httponly',
    titulo: 'Sessão em cookie httpOnly, não no localStorage',
    origem: 'Intranet SEDSODH',
    contexto:
      'Um script malicioso injetado na página leria qualquer token guardado no localStorage.',
    decisao:
      'O JWT vai num cookie httpOnly, SameSite=Strict e Secure. O front pergunta à API quem está logado.',
    consequencias: [
      'Nenhum JavaScript da página lê o token.',
      'SameSite=Strict fecha a porta para CSRF.',
      'O front e a API precisam estar no mesmo site (o Nginx resolve com /api).',
    ],
    aula: '7-2',
  },
  {
    id: 'pglite-em-desenvolvimento',
    titulo: 'PGlite quando não há banco configurado',
    origem: 'Intranet SEDSODH',
    contexto:
      'Nem toda máquina da secretaria permite instalar PostgreSQL ou Docker, e isso travava quem queria contribuir.',
    decisao:
      'Com DATABASE_URL vazia, a API sobe com PGlite (Postgres em WebAssembly) num arquivo local, com o mesmo SQL e as mesmas migrações.',
    consequencias: [
      'Clonar e rodar leva minutos, sem instalar nada além do Node.',
      'Desenvolvimento e produção usam o mesmo dialeto de SQL.',
      'O log avisa quando o PGlite está em uso, para não confundir com produção.',
    ],
    aula: '6-2',
  },
  {
    id: 'auditoria-sem-conteudo',
    titulo: 'Auditoria registra quem, o quê e quando, nunca o conteúdo',
    origem: 'Intranet SEDSODH',
    contexto:
      'Um órgão público precisa prestar contas, mas também cumprir a LGPD e minimizar dados pessoais.',
    decisao:
      'Cada ação gera uma linha com login, ação, alvo, data e IP. Textos, anexos e documentos não entram na auditoria.',
    consequencias: [
      'Dá para responder "quem mudou isso?" sem criar um segundo banco de dados pessoais.',
      'Falha ao auditar não derruba a requisição, mas vai para o log.',
    ],
    aula: '6-3',
  },
  {
    id: 'snapshots-imutaveis',
    titulo: 'Dado publicado vira snapshot e não se reescreve',
    origem: 'OPI API',
    contexto:
      'Indicadores públicos são citados em relatórios. Se o dado de ontem mudar sem registro, ninguém consegue conferir nada.',
    decisao:
      'Cada coleta gera um snapshot datado, escrito por inteiro antes de virar o "atual" (publicação atômica).',
    consequencias: [
      'Qualquer número citado pode ser conferido depois.',
      'Voltar para a versão anterior é trocar um ponteiro.',
      'O armazenamento cresce com o tempo e precisa de uma política de retenção.',
    ],
    aula: '8-3',
  },
  {
    id: 'fonte-fora-do-ar',
    titulo: 'Fonte fora do ar usa o último resultado bom',
    origem: 'OPI API',
    contexto: 'Portais públicos saem do ar, mudam de endereço e acrescentam colunas sem aviso.',
    decisao:
      'Cada coletor guarda o último resultado bom e o usa quando a fonte falha, marcando a data do dado. Modelos com extra="allow" aceitam colunas novas.',
    consequencias: [
      'Um portal fora do ar deixa um indicador atrasado, não o painel em branco.',
      'É preciso mostrar a data de referência, senão o dado antigo parece novo.',
    ],
    aula: '8-2',
  },
  {
    id: 'middleware-num-arquivo-so',
    titulo: 'Middleware da Vercel gerado num arquivo só',
    origem: 'sites os.eti.br',
    contexto:
      'Um middleware.ts que importava outro arquivo passou no teste local e derrubou a produção com erro 500: o import não foi empacotado.',
    decisao:
      'A lógica fica em src/borda/borda.ts e o middleware.js é gerado com esbuild. O CI regenera e falha se o arquivo não estiver em dia.',
    consequencias: [
      'O que roda na Vercel é exatamente o que foi testado.',
      'Ninguém edita o middleware.js à mão; o aviso está no topo do arquivo.',
    ],
    aula: '9-4',
  },
];
