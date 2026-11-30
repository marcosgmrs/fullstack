// =====================================================================
//  Conteúdo do curso: módulos e aulas.
//
//  Arquivo de DADOS PUROS (sem imports do Angular) de propósito: além do
//  site, ele é lido pelo middleware da Vercel (src/borda): prévia das aulas
//  nas redes sociais, `curl` no terminal e sitemap.xml. O teste
//  conteudo.spec.ts funciona como o "contrato" deste arquivo, no estilo da OPI API.
//
//  Público: quem sabe HTML e CSS. Toda aula tem um `resumo` em linguagem
//  simples ("Em uma frase") e cada módulo diz o seu `nivel`.
//  Cada módulo diz de onde veio (`origem`). Nada de endereço interno, nome de
//  servidor ou credencial: o site é público.
//
//  O `conteudo` é HTML simples, renderizado com [innerHTML] (o Angular
//  sanitiza). Tags aceitas: h2, h3, p, ul, ol, li, strong, em, code, pre,
//  blockquote, span, br, a. Os estilos ficam em .prosa (src/styles.css).
// =====================================================================

export type Nivel = 'primeiros passos' | 'base' | 'intermediário' | 'avançado';

export interface Aula {
  id: string;
  titulo: string;
  /** A ideia da aula em uma frase, sem jargão (aparece no topo e nas prévias) */
  resumo: string;
  /** Prompt pronto para copiar e testar numa IA */
  aiTip?: string;
  conteudo: string;
}

export interface Modulo {
  id: string;
  titulo: string;
  descricao: string;
  nivel: Nivel;
  /** De onde vieram as decisões do módulo (sistema real, fundamentos ou mercado) */
  origem: string;
  aulas: Aula[];
}

export const MODULOS: Modulo[] = [
  {
    id: '1',
    titulo: 'Primeiros Passos',
    descricao:
      'Para quem sabe HTML e CSS: o que muda num sistema, JavaScript, terminal e o seu primeiro servidor.',
    nivel: 'primeiros passos',
    origem: 'Para quem sabe HTML',
    aulas: [
      {
        id: '1-1',
        titulo: 'Do HTML ao sistema: o que muda',
        resumo:
          'Uma página HTML é igual para todo mundo; um sistema tem uma tela, um programa no servidor que decide as coisas e um banco que guarda tudo, e a API é o garçom entre eles.',
        aiTip:
          'Peça à IA: "Sei HTML e CSS. Explique, com a analogia de um restaurante, a diferença entre uma página estática e um sistema com front-end, back-end e banco de dados, sem usar jargão."',
        conteudo: `
          <h2>Você já sabe a parte que as pessoas veem</h2>
          <p>Uma página em HTML e CSS é como um <strong>cardápio impresso</strong>: bonito, organizado, mas igual para todo mundo e sem memória. Se você escrever seu nome nele, ninguém mais fica sabendo.</p>
          <p>Um <strong>sistema</strong> é o restaurante inteiro:</p>
          <ul>
          <li><strong>Front-end (o salão):</strong> o que a pessoa vê e toca. É o seu HTML e CSS, mais um pouco de JavaScript para reagir aos cliques.</li>
          <li><strong>Back-end (a cozinha):</strong> um programa rodando num computador chamado <strong>servidor</strong>. Recebe os pedidos, confere se fazem sentido e prepara a resposta.</li>
          <li><strong>Banco de dados (a despensa):</strong> onde tudo fica guardado: usuários, chamados, notícias. Sobrevive quando o servidor reinicia.</li>
          </ul>
          <p>O garçom que leva os pedidos do salão para a cozinha e traz a resposta de volta é a <strong>API</strong>. O cliente nunca entra na cozinha, e a cozinha nunca vai até a mesa: tudo passa pelo garçom.</p>
          <h3>Full-stack é saber andar pelo restaurante inteiro</h3>
          <p>Não é ser especialista em tudo. É entender o caminho completo o bastante para construir uma funcionalidade do começo ao fim e saber onde procurar quando algo dá errado. Este curso faz esse caminho em passos pequenos, a partir do que você já sabe.</p>
        `,
      },
      {
        id: '1-2',
        titulo: 'JavaScript para quem sabe HTML',
        resumo:
          'JavaScript é o que faz a página reagir: guarda valores em variáveis, agrupa passos em funções e responde a eventos como cliques.',
        aiTip:
          'Peça à IA: "Sei HTML. Me ensine o mínimo de JavaScript para: guardar um valor numa variável, escrever uma função, reagir ao clique de um botão e mudar um texto da página. Explique cada linha."',
        conteudo: `
          <h2>A linguagem que dá vida à página</h2>
          <p>HTML diz <em>o que</em> está na página. CSS diz <em>como</em> aparece. <strong>JavaScript</strong> diz <em>o que acontece</em> quando a pessoa interage. Ele roda dentro do navegador, e também fora dele, nos servidores.</p>
          <pre><code>&lt;p id="contador"&gt;0 cliques&lt;/p&gt;
&lt;button id="botao"&gt;Clique aqui&lt;/button&gt;

&lt;script&gt;
  // variável: uma caixa com um valor
  let cliques = 0;
  // pega o botão do HTML pelo id
  const botao = document.getElementById('botao');

  // função: um bloco de passos com nome
  function contar() {
    cliques = cliques + 1;
    document.getElementById('contador').textContent = cliques + ' cliques';
  }

  // "quando clicar no botão, rode contar"
  botao.addEventListener('click', contar);
&lt;/script&gt;</code></pre>
          <h3>As cinco ideias que você vai usar o tempo todo</h3>
          <ul>
          <li><strong>Variável</strong> (<code>let</code>, <code>const</code>): guarda um valor. <code>const</code> não muda; <code>let</code> pode mudar.</li>
          <li><strong>Função</strong>: um conjunto de passos que você chama pelo nome.</li>
          <li><strong>Objeto</strong>: um pacote de informações com nomes, como <code>{ nome: 'Ana', setor: 'TI' }</code>.</li>
          <li><strong>Lista</strong> (array): vários valores em ordem, como <code>['novo', 'resolvido']</code>.</li>
          <li><strong>Evento</strong>: algo que acontece (clique, digitação) e que dispara uma função.</li>
          </ul>
          <p>Salve esse código num arquivo <code>.html</code>, abra no navegador e clique. Depois aperte F12 e abra a aba Console: é lá que o JavaScript conta o que deu errado.</p>
        `,
      },
      {
        id: '1-3',
        titulo: 'O terminal sem medo',
        resumo:
          'O terminal é uma janela para dar ordens ao computador por texto; com meia dúzia de comandos você já navega e roda projetos.',
        aiTip:
          'Peça à IA: "Nunca usei o terminal. Me explique o que ele é e me ensine os 8 comandos mais usados por um desenvolvedor web no Windows e no Linux, com um exemplo de cada."',
        conteudo: `
          <h2>Uma conversa por texto com o computador</h2>
          <p>O <strong>terminal</strong> (no Windows, o PowerShell ou o Terminal) é uma janela onde você digita comandos em vez de clicar. Parece antigo, mas é onde as ferramentas de desenvolvimento vivem: quase todas são usadas assim.</p>
          <pre><code>pwd                  # onde estou? (mostra a pasta atual)
ls                   # o que tem aqui? (lista os arquivos)
cd projetos          # entra na pasta "projetos"
cd ..                # volta uma pasta
mkdir meu-site       # cria uma pasta
code .               # abre a pasta atual no VS Code
node --version       # o Node está instalado? qual versão?
npm start            # roda o comando "start" do projeto</code></pre>
          <p>O <code>#</code> e o que vem depois são comentários: estão aqui só para explicar, não precisa digitar.</p>
          <h3>Três dicas que evitam sufoco</h3>
          <ul>
          <li><strong>Tab completa</strong> nomes de pastas e arquivos. Digite <code>cd proj</code> e aperte Tab.</li>
          <li><strong>Seta para cima</strong> traz o último comando de volta.</li>
          <li><strong>Ctrl + C</strong> interrompe um programa que está rodando (como um servidor).</li>
          </ul>
          <p>Leia a mensagem de erro inteira antes de se assustar. Na maioria das vezes, ela diz exatamente o que faltou.</p>
        `,
      },
      {
        id: '1-4',
        titulo: 'Preparando o computador: Node, VS Code e Git',
        resumo:
          'Node roda JavaScript fora do navegador, o npm baixa código pronto, o VS Code é o editor e o Git guarda o histórico.',
        aiTip:
          'Peça à IA: "Me guie para instalar o Node.js LTS, o VS Code e o Git no meu computador (diga qual sistema eu uso) e me dê os comandos para conferir se cada um foi instalado corretamente."',
        conteudo: `
          <h2>Três instalações e você está pronto</h2>
          <ul>
          <li><strong>Node.js</strong> (versão LTS, a de suporte longo): permite rodar JavaScript fora do navegador. Vem com o <strong>npm</strong>, que baixa bibliotecas prontas para o seu projeto.</li>
          <li><strong>VS Code</strong>: o editor de código mais usado. Gratuito, com extensões para tudo.</li>
          <li><strong>Git</strong>: guarda o histórico do seu código. A aula 2-3 ensina a usar.</li>
          </ul>
          <p>Depois de instalar, abra o terminal e confira:</p>
          <pre><code>node --version     # algo como v22.x
npm --version
git --version</code></pre>
          <h3>O que é o npm, na prática</h3>
          <p>Ninguém escreve tudo do zero. O npm é uma loja gratuita de código pronto (os <strong>pacotes</strong>). Num projeto, o arquivo <code>package.json</code> lista quais pacotes ele usa, e o comando <code>npm install</code> baixa todos para a pasta <code>node_modules</code>.</p>
          <p>A pasta <code>node_modules</code> é grande e pode ser apagada e baixada de novo a qualquer momento. Por isso ela nunca vai para o Git.</p>
        `,
      },
      {
        id: '1-5',
        titulo: 'Seu primeiro servidor em 15 linhas',
        resumo:
          'Um servidor é um programa que fica esperando pedidos e responde; com Node você escreve um em poucas linhas.',
        aiTip:
          'Peça à IA: "Escreva um servidor em Node.js, sem bibliotecas, que responde uma lista de chamados em JSON no endereço /api/chamados, e explique cada linha para quem só sabe HTML."',
        conteudo: `
          <h2>Agora você está na cozinha</h2>
          <p>Crie uma pasta, abra no VS Code e crie o arquivo <code>servidor.js</code>:</p>
          <pre><code>const http = require('node:http');

const chamados = [
  { id: 1, assunto: 'Impressora sem toner', status: 'novo' },
  { id: 2, assunto: 'Senha do e-mail', status: 'resolvido' },
];

const servidor = http.createServer((pedido, resposta) =&gt; {
  if (pedido.url === '/api/chamados') {
    resposta.writeHead(200, { 'Content-Type': 'application/json' });
    resposta.end(JSON.stringify(chamados));
  } else {
    resposta.writeHead(404);
    resposta.end('Não encontrado');
  }
});

servidor.listen(3000, () =&gt; console.log('Rodando em http://localhost:3000'));</code></pre>
          <p>No terminal, dentro da pasta, rode <code>node servidor.js</code> e abra <code>http://localhost:3000/api/chamados</code> no navegador. A lista aparece em <strong>JSON</strong>, o formato de texto que front e back usam para conversar.</p>
          <h3>O que acabou de acontecer</h3>
          <ul>
          <li><code>localhost</code> é o seu próprio computador; <code>3000</code> é a "porta" onde o servidor atende.</li>
          <li>O servidor olha o endereço pedido (<code>pedido.url</code>) e decide o que responder.</li>
          <li><code>200</code> e <code>404</code> são códigos de status: "deu certo" e "não existe". A aula 2-1 explica todos.</li>
          </ul>
          <p>Isso é uma API, do tamanho mínimo. O NestJS e o FastAPI que você verá depois fazem o mesmo, com organização para sistemas grandes.</p>
        `,
      },
      {
        id: '1-6',
        titulo: 'Sua página conversa com o servidor',
        resumo:
          'Com fetch, a página pede dados ao servidor sem recarregar e monta a tela com a resposta.',
        aiTip:
          'Peça à IA: "Escreva uma página HTML que usa fetch para buscar /api/chamados de um servidor Node, mostra os chamados numa lista e exibe uma mensagem amigável se o servidor estiver desligado."',
        conteudo: `
          <h2>O salão pede, a cozinha responde</h2>
          <p>Junte as duas pontas. Primeiro, ensine o servidor da aula anterior a entregar a página. Acrescente antes do <code>else</code>:</p>
          <pre><code>} else if (pedido.url === '/') {
  resposta.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  resposta.end(require('node:fs').readFileSync('index.html'));</code></pre>
          <p>Depois crie o <code>index.html</code> na mesma pasta, reinicie o servidor (Ctrl + C e <code>node servidor.js</code>) e abra <code>http://localhost:3000</code>:</p>
          <pre><code>&lt;h1&gt;Chamados&lt;/h1&gt;
&lt;ul id="lista"&gt;&lt;li&gt;Carregando...&lt;/li&gt;&lt;/ul&gt;

&lt;script&gt;
  async function carregar() {
    const lista = document.getElementById('lista');
    try {
      const resposta = await fetch('/api/chamados'); // pede ao servidor
      const chamados = await resposta.json(); // lê o JSON
      lista.innerHTML = '';
      for (const c of chamados) {
        const item = document.createElement('li');
        item.textContent = c.assunto + ' (' + c.status + ')';
        lista.append(item);
      }
    } catch {
      lista.innerHTML = '&lt;li&gt;Não foi possível falar com o servidor.&lt;/li&gt;';
    }
  }
  carregar();
&lt;/script&gt;</code></pre>
          <h3>As palavras novas</h3>
          <ul>
          <li><strong><code>fetch</code></strong> faz um pedido ao servidor sem recarregar a página.</li>
          <li><strong><code>async</code> / <code>await</code></strong>: o pedido demora; <code>await</code> espera a resposta chegar antes de seguir.</li>
          <li><strong><code>try</code> / <code>catch</code></strong>: se algo falhar no <code>try</code>, o <code>catch</code> mostra uma mensagem em vez de deixar a página quebrada.</li>
          <li>Use <code>textContent</code> para colocar texto vindo do servidor: ele nunca vira HTML, o que evita um ataque chamado XSS.</li>
          </ul>
          <p>Pronto: você tem um sistema full-stack de verdade, só que pequeno. Falta o banco, a segurança e a organização. É disso que tratam os próximos módulos.</p>
        `,
      },
    ],
  },
  {
    id: '2',
    titulo: 'Fundamentos da Web',
    descricao:
      'HTTP, REST, Git, TypeScript e SQL: a base que todas as camadas usam, explicada uma vez.',
    nivel: 'base',
    origem: 'Fundamentos',
    aulas: [
      {
        id: '2-1',
        titulo: 'HTTP: métodos, status e cabeçalhos',
        resumo:
          'HTTP é o idioma da conversa entre navegador e servidor: o método diz o que se quer fazer e o status diz como terminou.',
        aiTip:
          'Peça à IA: "Explique os métodos HTTP (GET, POST, PUT, PATCH, DELETE), os grupos de status (2xx a 5xx) e os cabeçalhos mais comuns, com um exemplo de requisição e resposta completas."',
        conteudo: `
          <h2>A conversa entre o navegador e o servidor</h2>
          <p>Toda tela que carrega dados faz uma <strong>requisição HTTP</strong> e recebe uma <strong>resposta</strong>. Entender as duas partes resolve metade das dúvidas de depuração.</p>
          <pre><code>POST /api/chamados HTTP/1.1
Content-Type: application/json
Cookie: sessao=...

{"assunto": "Impressora sem toner"}

HTTP/1.1 201 Created
Content-Type: application/json

{"id": 4182, "status": "novo"}</code></pre>
          <h3>Os métodos dizem a intenção</h3>
          <ul>
          <li><code>GET</code> lê, sem mudar nada. <code>POST</code> cria.</li>
          <li><code>PUT</code> substitui inteiro; <code>PATCH</code> muda só alguns campos. <code>DELETE</code> remove.</li>
          </ul>
          <h3>O status diz o que aconteceu</h3>
          <ul>
          <li><strong>2xx</strong> deu certo (200 OK, 201 Created, 204 sem conteúdo).</li>
          <li><strong>4xx</strong> o pedido tem problema: 400 dados inválidos, 401 sem login, 403 sem permissão, 404 não existe.</li>
          <li><strong>5xx</strong> o servidor falhou. Aí o problema é seu, não de quem pediu.</li>
          </ul>
          <p>Abra a aba Rede (Network) do navegador com F12 e veja isso acontecendo em qualquer site.</p>
        `,
      },
      {
        id: '2-2',
        titulo: 'REST e JSON: desenhando rotas',
        resumo:
          'REST organiza uma API em endereços que são coisas (como /chamados) e usa o método HTTP para dizer a ação.',
        aiTip:
          'Peça à IA: "Desenhe as rotas REST de um recurso de chamados (listar com filtro e paginação, ver um, criar, mudar status, comentar) e diga qual método e status cada uma usa."',
        conteudo: `
          <h2>Substantivos na URL, verbos no método</h2>
          <p><strong>REST</strong> é um estilo de organizar uma API em torno de <strong>recursos</strong>. A URL diz <em>o quê</em>; o método diz <em>o que fazer</em>:</p>
          <pre><code>GET    /api/chamados?status=aberto&amp;pagina=2   lista, com filtro
GET    /api/chamados/4182                      um chamado
POST   /api/chamados                           cria
PATCH  /api/chamados/4182                      muda campos (ex.: status)
POST   /api/chamados/4182/comentarios          comenta</code></pre>
          <h3>Boas práticas que o mercado espera</h3>
          <ul>
          <li>Plural e minúsculas: <code>/chamados</code>, não <code>/getChamado</code>.</li>
          <li>Filtros e paginação na query string, nunca no corpo de um GET.</li>
          <li>Erros com corpo útil: <code>{"erro": "assunto é obrigatório"}</code>, não só um 400 seco.</li>
          <li>Listas grandes sempre paginadas. Uma tabela com 50 mil linhas derruba o navegador antes do servidor.</li>
          </ul>
          <p><strong>JSON</strong> é o formato do corpo: texto simples, com objetos, listas, textos, números, booleanos e <code>null</code>. Datas viajam como texto no padrão ISO 8601 (<code>2026-11-30T14:00:00Z</code>).</p>
        `,
      },
      {
        id: '2-3',
        titulo: 'Git no dia a dia: branch, commit e pull request',
        resumo:
          'Git tira fotos do seu código a cada passo, para você voltar atrás, trabalhar em paralelo e revisar antes de juntar.',
        aiTip:
          'Peça à IA: "Me ensine um fluxo de Git para uma pessoa só ou uma equipe pequena: criar branch, fazer commits pequenos com boas mensagens, abrir pull request, revisar e integrar na main."',
        conteudo: `
          <h2>O histórico é documentação</h2>
          <p>Git guarda cada versão do projeto. Usado com método, ele responde "quando isso mudou e por quê?" melhor do que qualquer planilha.</p>
          <pre><code>git switch -c chamados-anexos      # uma branch por assunto
git add -p                          # escolhe o que entra, trecho a trecho
git commit -m "Chamados: aceita anexos de até 10 MB"
git push -u origin chamados-anexos # e abre o pull request no GitHub</code></pre>
          <h3>Hábitos que fazem diferença</h3>
          <ul>
          <li><strong>Commits pequenos</strong>, cada um com uma ideia. Fica fácil revisar e desfazer.</li>
          <li><strong>Mensagem que explica</strong>: o quê e, se não for óbvio, por quê.</li>
          <li><strong>Pull request mesmo sozinho:</strong> o CI roda, você relê o diff com calma e o histórico ganha contexto.</li>
          <li><strong>main sempre publicável:</strong> o que está lá pode ir para o ar a qualquer momento.</li>
          </ul>
          <p>Com agentes de IA, isso vale em dobro: faça um commit antes de pedir uma mudança grande. Se der errado, você volta.</p>
        `,
      },
      {
        id: '2-4',
        titulo: 'TypeScript essencial para os dois lados',
        resumo:
          'TypeScript é JavaScript com etiquetas de tipo, que avisam do erro no editor antes de o programa rodar.',
        aiTip:
          'Peça à IA: "Explique os recursos de TypeScript que mais uso no front e na API: interfaces, tipos união, narrowing, genéricos simples, unknown em vez de any e o modo strict, com um exemplo de cada."',
        conteudo: `
          <h2>Os tipos pegam o erro antes de rodar</h2>
          <p>TypeScript é JavaScript com tipos. O mesmo conhecimento serve no Angular e no NestJS, e é o que a maioria das vagas de full-stack JavaScript pede.</p>
          <pre><code>type Status = 'novo' | 'em_andamento' | 'resolvido';

interface Chamado {
  id: number;
  assunto: string;
  status: Status;
  resolvidoEm?: string;   // opcional
}

function rotulo(c: Chamado): string {
  if (c.status === 'resolvido') return \`Resolvido em \${c.resolvidoEm ?? '?'}\`;
  return c.status === 'novo' ? 'Novo' : 'Em andamento';
}</code></pre>
          <h3>O que mais rende</h3>
          <ul>
          <li><strong>Tipos união</strong> (<code>'novo' | 'resolvido'</code>) em vez de texto livre: o editor avisa do erro de digitação.</li>
          <li><strong><code>unknown</code> em vez de <code>any</code></strong> para dados de fora: obriga a conferir antes de usar.</li>
          <li><strong><code>strict: true</code></strong> no <code>tsconfig.json</code>, sempre. Desligar o strict é desligar o motivo de usar TypeScript.</li>
          </ul>
        `,
      },
      {
        id: '2-5',
        titulo: 'SQL essencial: consultas, JOIN e índices',
        resumo:
          'SQL é a língua para pedir dados a um banco relacional: escolher, filtrar, juntar tabelas e contar.',
        aiTip:
          'Peça à IA: "Com as tabelas chamados e setores, escreva consultas SQL para listar chamados abertos por setor, contar por status e encontrar setores sem chamado, explicando JOIN, GROUP BY e quando criar um índice."',
        conteudo: `
          <h2>A língua que todo banco relacional fala</h2>
          <p>ORMs ajudam, mas quem entende SQL lê o que o ORM gera, escreve a migração certa e encontra a consulta lenta. O essencial cabe numa página:</p>
          <pre><code>-- chamados abertos, com o nome do setor
SELECT c.id, c.assunto, s.nome AS setor
FROM chamados c
JOIN setores s ON s.id = c.setor_id
WHERE c.status &lt;&gt; 'resolvido'
ORDER BY c.criado_em DESC
LIMIT 20;

-- quantos por status
SELECT status, count(*) FROM chamados GROUP BY status;</code></pre>
          <h3>Três ideias que evitam problemas</h3>
          <ul>
          <li><strong>Chave estrangeira</strong> (<code>setor_id</code> apontando para <code>setores</code>): o banco impede chamado de setor que não existe.</li>
          <li><strong>Índice</strong> nas colunas usadas em <code>WHERE</code>, <code>JOIN</code> e <code>ORDER BY</code> de consultas frequentes. Sem ele, o banco lê a tabela inteira.</li>
          <li><strong>Parâmetros, nunca concatenação:</strong> <code>WHERE id = $1</code>, e não montar o texto com o que o usuário digitou. É a defesa contra injeção de SQL.</li>
          </ul>
          <p>Para ver o plano de uma consulta lenta, coloque <code>EXPLAIN ANALYZE</code> na frente dela.</p>
        `,
      },
    ],
  },
  {
    id: '3',
    titulo: 'O Mapa do Full-stack',
    descricao:
      'O que acontece entre o clique e o banco, quem fala com quem e como organizar o repositório.',
    nivel: 'base',
    origem: 'Intranet SEDSODH',
    aulas: [
      {
        id: '3-1',
        titulo: 'Do clique ao banco: o caminho de uma requisição',
        resumo:
          'Um clique passa por navegador, servidor web, API, outros sistemas e banco; saber o caminho ajuda a descobrir onde algo quebrou.',
        aiTip:
          'Peça à IA: "Desenhe em texto o caminho de uma requisição numa aplicação Angular + NestJS + PostgreSQL atrás de um Nginx, do clique do usuário até a linha no banco, e diga onde cada tipo de erro costuma aparecer."',
        conteudo: `
          <h2>Uma viagem em cinco paradas</h2>
          <p>Quando alguém clica em "Abrir chamado" na intranet, a requisição passa por cinco lugares antes de virar uma linha no banco:</p>
          <ol>
          <li><strong>Navegador:</strong> o Angular monta o pedido e chama <code>/api/chamados</code>.</li>
          <li><strong>Nginx:</strong> entrega os arquivos do front e repassa tudo o que começa com <code>/api</code> para a API.</li>
          <li><strong>API (NestJS):</strong> confere quem é a pessoa, se ela pode fazer aquilo e valida os dados.</li>
          <li><strong>Integrações:</strong> se for preciso, a API conversa com outros sistemas (o GLPI, no caso dos chamados).</li>
          <li><strong>Banco (PostgreSQL):</strong> grava o que precisa ficar e registra a auditoria.</li>
          </ol>
          <p>Saber esse caminho de cor é o que separa "deu erro" de "deu 403 na API porque o grupo do AD não libera o módulo". Cada parada tem seu tipo de falha, e o primeiro passo de qualquer depuração é descobrir em qual delas o problema está.</p>
          <h3>Onde olhar quando quebra</h3>
          <ul>
          <li>Erro no console do navegador: front ou rede.</li>
          <li>Status 4xx: a API recusou (sessão, permissão, validação).</li>
          <li>Status 5xx: a API ou algo atrás dela falhou. Hora de ler o log do servidor.</li>
          </ul>
        `,
      },
      {
        id: '3-2',
        titulo: 'A regra de ouro: o navegador só fala com a API',
        resumo:
          'Tudo o que chega ao navegador pode ser visto por qualquer pessoa, então senhas e acessos a outros sistemas ficam só no servidor.',
        aiTip:
          'Peça à IA: "Explique por que um front-end nunca deve chamar diretamente o banco de dados ou um sistema interno com credencial, e mostre como mover essa chamada para uma rota da API."',
        conteudo: `
          <h2>Credencial não mora no navegador</h2>
          <p>A intranet integra o Active Directory, o GLPI, o Zabbix e um servidor de PDF. Nenhum deles é acessado pelo navegador. A regra escrita na documentação de arquitetura é curta:</p>
          <blockquote>O navegador só fala com a API. GLPI, Zabbix, AD, banco e Stirling nunca são expostos; credenciais ficam só no servidor.</blockquote>
          <p>Tudo o que vai para o navegador é público, mesmo "escondido" num arquivo de configuração. Se o front tivesse o token do GLPI, qualquer pessoa com o F12 aberto também teria.</p>
          <h3>O que a API ganha sendo a porteira</h3>
          <ul>
          <li><strong>Segurança:</strong> credenciais e endereços internos ficam fora do alcance do usuário.</li>
          <li><strong>Controle:</strong> a API decide quem pode o quê, e registra na auditoria.</li>
          <li><strong>Troca sem dor:</strong> se o GLPI mudar de versão, só a API precisa saber.</li>
          </ul>
          <p>Quando a IA sugerir "é só chamar a API do sistema X direto do Angular", desconfie e pergunte onde fica a credencial.</p>
        `,
      },
      {
        id: '3-3',
        titulo: 'Um repositório, várias peças: o monorepo',
        resumo:
          'Guardar a tela, a API e a documentação no mesmo repositório deixa as mudanças relacionadas andarem juntas.',
        aiTip:
          'Peça à IA: "Proponha uma estrutura de monorepo para um sistema com front Angular, API NestJS, scripts de infraestrutura e documentação, explicando o que vai em cada pasta e como evitar dependências cruzadas."',
        conteudo: `
          <h2>Tudo junto, cada coisa no seu lugar</h2>
          <p>A intranet vive num repositório só, dividido assim:</p>
          <pre><code>apps/api      NestJS: auth, notícias, portal, ferramentas, integrações, db
apps/web      Angular: layout, páginas, core (sessão, tema, guards)
infra         docker-compose.yml, backup, .env.example, certificados
docs          arquitetura, roadmap, pedidos à TI, identidade visual</code></pre>
          <p>A vantagem é poder mudar o front e a API no mesmo commit: a mudança de contrato e o código que a usa andam juntos e são revisados juntos.</p>
          <h3>Três cuidados</h3>
          <ul>
          <li>Cada app tem o seu <code>package.json</code>: o front não importa código da API, e vice-versa.</li>
          <li><code>infra</code> tem um <code>.env.example</code> versionado; o <code>.env</code> de verdade, com segredos, nunca entra no Git.</li>
          <li><code>docs</code> é parte do produto. Decisão sem registro vira discussão repetida.</li>
          </ul>
        `,
      },
      {
        id: '3-4',
        titulo: 'Escolher a pilha pelo problema, não pela moda',
        resumo:
          'Não existe linguagem melhor em geral; escolhe-se a que resolve aquele problema com menos risco para quem vai manter.',
        aiTip:
          'Peça à IA: "Compare NestJS e FastAPI para dois casos: um sistema interno com regras de negócio e login corporativo, e uma API de dados que coleta e publica indicadores públicos. Recomende um para cada e justifique."',
        conteudo: `
          <h2>Dois projetos, duas pilhas, um critério</h2>
          <p>A intranet usa <strong>TypeScript dos dois lados</strong> (Angular e NestJS). A OPI API usa <strong>Python com FastAPI</strong>. Não é contradição: cada escolha veio do problema.</p>
          <ul>
          <li><strong>Intranet:</strong> regras de negócio, permissões, integrações corporativas. Mesmo idioma no front e na API significa tipos compartilhados no raciocínio e uma pessoa só conseguindo manter tudo.</li>
          <li><strong>OPI API:</strong> coletar planilhas e APIs públicas, cruzar e publicar indicadores. O ecossistema de dados do Python (pandas, leitores de planilha, clientes de API pública) já resolve metade do trabalho.</li>
          </ul>
          <h3>Perguntas que decidem</h3>
          <ol>
          <li>Quem vai manter isso daqui a um ano?</li>
          <li>Que biblioteca já resolve a parte difícil?</li>
          <li>Onde vai rodar, e quanto custa deixar ligado?</li>
          </ol>
          <p>"Qual é a melhor linguagem?" não tem resposta. "Qual resolve este problema com menos risco?" tem.</p>
        `,
      },
    ],
  },
  {
    id: '4',
    titulo: 'Front-end Angular de Verdade',
    descricao:
      'Standalone, signals, zoneless e rotas lazy num sistema com muitos módulos, sem confundir esconder com proteger.',
    nivel: 'intermediário',
    origem: 'Intranet SEDSODH',
    aulas: [
      {
        id: '4-1',
        titulo: 'Standalone, signals e zoneless no dia a dia',
        resumo:
          'No Angular atual, os dados da tela ficam em signals, e a tela se atualiza sozinha quando eles mudam.',
        aiTip:
          'Peça à IA: "Converta este componente Angular que usa @Input, ngOnInit e subscribe para a forma moderna com input(), signals, computed() e toSignal(), explicando cada troca."',
        conteudo: `
          <h2>O Angular que está em produção</h2>
          <p>O front da intranet é Angular 22: componentes standalone, estado em <strong>signals</strong> e sem zone.js. Na prática, três hábitos mudam:</p>
          <ul>
          <li><strong>Estado é signal:</strong> <code>signal()</code> guarda, <code>computed()</code> deriva, <code>effect()</code> só para efeitos colaterais (aplicar o tema no <code>&lt;html&gt;</code>, por exemplo).</li>
          <li><strong>Entrada é <code>input()</code>:</strong> inclusive o <code>:id</code> da rota, com <code>withComponentInputBinding()</code>.</li>
          <li><strong>Observable vira signal na borda:</strong> <code>toSignal()</code> ou <code>httpResource</code>, e o template só lê signals.</li>
          </ul>
          <pre><code>readonly id = input.required&lt;string&gt;();
readonly chamado = computed(() =&gt; this.lista().find((c) =&gt; c.id === this.id()));</code></pre>
          <p>Sem zone.js, o Angular só redesenha o que depende de um signal que mudou. Código que altera variável comum "por fora" deixa de atualizar a tela: é o sinal de que aquilo precisava ser signal.</p>
        `,
      },
      {
        id: '4-2',
        titulo: 'Rotas lazy: um bundle por módulo',
        resumo:
          'Cada área do sistema vira um arquivo separado, baixado só quando alguém entra nela, e a primeira página abre mais rápido.',
        aiTip:
          'Peça à IA: "Organize as rotas de uma intranet com módulos Comunicação, Financeiro e TI usando loadComponent e loadChildren, de forma que cada módulo seja um arquivo JavaScript separado."',
        conteudo: `
          <h2>Ninguém baixa o que não vai usar</h2>
          <p>A intranet tem módulos por área: Comunicação, TI, Financeiro, NAC. Quem é da Ascom nunca abre o Financeiro. Com rotas lazy, cada módulo vira um arquivo separado, baixado só quando alguém entra nele.</p>
          <pre><code>{
  path: 'comunicacao',
  canActivate: [exigeModulo('comunicacao')],
  loadComponent: () =&gt; import('./paginas/comunicacao').then((m) =&gt; m.Comunicacao),
  title: 'Comunicação · Intranet SEDSODH',
}</code></pre>
          <p>Repare no <code>title</code> em cada rota: o nome da aba muda junto com a página, o que ajuda quem tem dez abas abertas e quem usa leitor de tela.</p>
          <h3>Como conferir</h3>
          <p>Rode <code>ng build</code> e leia a tabela "Lazy chunk files": cada módulo deve aparecer como uma linha própria. Se um módulo pesado aparecer no "Initial", algum import direto está puxando ele para o bundle inicial.</p>
        `,
      },
      {
        id: '4-3',
        titulo: 'O menu esconde, a API protege',
        resumo:
          'Esconder um botão não protege nada: quem garante que só a pessoa certa vê o dado é a API.',
        aiTip:
          'Peça à IA: "Escreva um guard funcional do Angular que só libera uma rota se a sessão tiver um módulo, e explique por que esse guard sozinho não protege os dados."',
        conteudo: `
          <h2>Guard no front é conforto, não segurança</h2>
          <p>No Angular, o menu da intranet só mostra o que a sessão permite, e um guard impede que alguém navegue para um módulo que não é seu. Isso é bom para a experiência, mas não protege nada: qualquer pessoa pode abrir o console e chamar a API na mão.</p>
          <blockquote>No Angular o menu só mostra o que a sessão permite, mas quem protege o dado é a API.</blockquote>
          <p>Por isso a mesma regra existe duas vezes:</p>
          <ul>
          <li><strong>No front:</strong> <code>exigeModulo('financeiro')</code> no <code>canActivate</code>, para não mostrar uma tela que vai dar erro.</li>
          <li><strong>Na API:</strong> <code>@RequerModulo('financeiro')</code> no controller, que responde 403 mesmo para quem digitou a URL.</li>
          </ul>
          <p>Teste de bolso: desligue o guard do front e tente acessar o dado. Se ele aparecer, a proteção estava no lugar errado.</p>
        `,
      },
      {
        id: '4-4',
        titulo: 'Tema e acessibilidade sem "piscar"',
        resumo:
          'Um script pequeno aplica o tema antes de a página aparecer, sem piscar e sem quebrar as regras de segurança.',
        aiTip:
          'Peça à IA: "Implemente tema claro/escuro num app Angular que respeita a preferência do sistema, lembra a escolha e não pisca na carga, compatível com uma Content-Security-Policy que proíbe script inline."',
        conteudo: `
          <h2>A primeira pintura já com o tema certo</h2>
          <p>Se o tema for aplicado pelo Angular, a página aparece clara por um instante antes de escurecer. A solução usada na intranet e nos sites da família os.eti.br é um script minúsculo que roda antes de tudo:</p>
          <pre><code>&lt;script src="preferencias.js"&gt;&lt;/script&gt;  &lt;!-- no &lt;head&gt;, antes do Angular --&gt;</code></pre>
          <p>Ele lê o <code>localStorage</code> (ou a preferência do sistema) e põe <code>data-tema</code> no <code>&lt;html&gt;</code>. Depois, um serviço com signals assume e mantém tudo sincronizado.</p>
          <h3>Por que um arquivo e não um script inline</h3>
          <p>Com uma CSP <code>script-src 'self'</code>, qualquer <code>&lt;script&gt;</code> escrito dentro do HTML é bloqueado. Um arquivo do próprio site passa. Segurança e acessibilidade convivem quando a decisão é pensada junto.</p>
          <h3>O pacote mínimo de acessibilidade</h3>
          <ul>
          <li>Tema claro/escuro, tamanho do texto e alto contraste, lembrados entre visitas.</li>
          <li>"Pular para o conteúdo", foco visível e respeito a "reduzir movimento".</li>
          <li>Na intranet, também o VLibras oficial, para tradução em Libras.</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: '5',
    titulo: 'API com NestJS',
    descricao:
      'Módulos, guards e decorators próprios, validação e a API como porteira das integrações.',
    nivel: 'intermediário',
    origem: 'Intranet SEDSODH',
    aulas: [
      {
        id: '5-1',
        titulo: 'Módulos, controllers e serviços',
        resumo:
          'No NestJS, cada assunto da API tem um módulo, com uma parte que recebe o pedido e outra que aplica as regras.',
        aiTip:
          'Peça à IA: "Explique a divisão entre módulo, controller e serviço no NestJS usando o exemplo de um módulo de notícias com listar, criar e publicar, e mostre onde fica cada regra."',
        conteudo: `
          <h2>Cada coisa no seu andar</h2>
          <p>A API da intranet é dividida por assunto: <code>auth</code>, <code>noticias</code>, <code>portal</code>, <code>ferramentas</code>, <code>chamados</code>, <code>integracoes</code>. Dentro de cada um, o padrão do NestJS:</p>
          <ul>
          <li><strong>Controller:</strong> recebe a requisição HTTP, lê parâmetros e devolve a resposta. Fino de propósito.</li>
          <li><strong>Serviço:</strong> a regra de negócio (quem pode publicar, o que muda de status).</li>
          <li><strong>Módulo:</strong> junta os dois e declara do que depende (banco, auditoria).</li>
          </ul>
          <p>Por que tudo próprio e não um CMS pronto? A documentação responde: "os módulos Financeiro e NAC são regras de negócio, não só conteúdo". Um CMS resolve página; não resolve fluxo de aprovação e permissão por grupo do AD.</p>
          <h3>Sinal de que algo está no lugar errado</h3>
          <p>Controller com <code>if</code> de regra de negócio, ou serviço lendo <code>req.headers</code>. Cada camada fala a sua língua.</p>
        `,
      },
      {
        id: '5-2',
        titulo: 'Guards e decorators que contam a regra',
        resumo:
          'Uma etiqueta em cima da rota diz quem pode usá-la, e um porteiro único confere isso em todos os pedidos.',
        aiTip:
          'Peça à IA: "Crie no NestJS um decorator @RequerModulo(nome) com SetMetadata e um guard global que lê esse metadado e responde 403 quando a sessão não tem o módulo."',
        conteudo: `
          <h2>A regra escrita em cima da rota</h2>
          <p>Na intranet, quem lê o controller sabe na hora quem pode usar cada rota, porque a regra está num decorator:</p>
          <pre><code>export const RequerModulo = (m: Modulo) =&gt; SetMetadata(MODULO, m);
export const Publica = () =&gt; SetMetadata(PUBLICA, true);
export const Leitura = () =&gt; SetMetadata(LEITURA, true);

@RequerModulo('financeiro')
@Controller('financeiro')
export class FinanceiroController { ... }</code></pre>
          <p>Um <strong>guard global</strong> lê esses metadados em toda requisição. A regra padrão é a mais segura: <strong>toda rota exige login</strong>, a não ser que diga o contrário com <code>@Publica()</code> ou <code>@Leitura()</code>.</p>
          <h3>Leitura aberta, mas só na rede interna</h3>
          <p>Notícias, ramais e agenda podem ser lidos sem login, mas o guard só aceita isso para IPs de rede privada (10.x, 172.16–31.x, 192.168.x). É defesa para o dia em que alguém, por engano, publicar a API na internet.</p>
        `,
      },
      {
        id: '5-3',
        titulo: 'Validar o que entra, sempre',
        resumo:
          'O formulário confere os dados para ajudar quem digita, mas a API confere de novo, porque qualquer um pode chamá-la diretamente.',
        aiTip:
          'Peça à IA: "Liste as validações que uma rota de abrir chamado deve fazer no servidor (tipos, tamanhos, campos obrigatórios, anexos) e mostre como implementá-las no NestJS."',
        conteudo: `
          <h2>O front valida para ajudar; a API valida para garantir</h2>
          <p>O formulário reativo do Angular avisa que o campo está vazio. Ótimo para quem usa. Mas a API recebe requisições de qualquer lugar, inclusive de quem nunca abriu o formulário. Por isso a validação de verdade mora no servidor:</p>
          <ul>
          <li><strong>Tipo e formato:</strong> converter e conferir (<code>String(corpo?.usuario ?? '')</code> antes de usar).</li>
          <li><strong>Tamanho:</strong> limite para textos e anexos, para ninguém derrubar o servidor com um arquivo gigante.</li>
          <li><strong>Regra de negócio:</strong> o chamado é do setor da pessoa? O status pode mudar para esse valor?</li>
          </ul>
          <h3>Erros que ensinam</h3>
          <p>Na intranet, o login fora do HTTPS em produção responde <strong>426</strong> com a mensagem "Use o endereço https:// (a senha não pode trafegar sem criptografia)". Um erro com o porquê economiza um chamado.</p>
        `,
      },
      {
        id: '5-4',
        titulo: 'A API como porteira das integrações',
        resumo:
          'A API conversa com os outros sistemas por você e trata as falhas deles, para que uma queda lá não derrube tudo aqui.',
        aiTip:
          'Peça à IA: "Desenhe um módulo de integração NestJS para um sistema externo (ex.: GLPI) com timeout, tratamento de erro e cache, de forma que a falha do sistema externo não derrube a intranet."',
        conteudo: `
          <h2>Quando o outro sistema cai, a intranet continua</h2>
          <p>A intranet conversa com quatro sistemas: Active Directory (LDAPS), GLPI (API REST), Zabbix (JSON-RPC) e Stirling-PDF (rede interna do Docker). Cada um pode estar fora do ar, lento ou numa versão diferente da esperada.</p>
          <h3>Lições que vieram do GLPI</h3>
          <ul>
          <li><strong>Confira na interface antes de programar:</strong> as buscas da API foram testadas na própria tela do GLPI. Descobriu-se que o filtro <code>equals</code> em requerente compara o <strong>ID</strong>, não o login: a API resolve o ID antes.</li>
          <li><strong>Tenha um plano B:</strong> o painel de inventário não depende da API do GLPI. Um script extrai só as colunas necessárias do backup do banco e a intranet importa o JSON.</li>
          <li><strong>Isole a falha:</strong> integração com timeout e mensagem clara ("GLPI indisponível agora") em vez de um 500 genérico.</li>
          </ul>
          <p>Integração boa é a que você consegue desligar sem derrubar o resto.</p>
        `,
      },
    ],
  },
  {
    id: '6',
    titulo: 'Dados com PostgreSQL',
    descricao:
      'Modelagem com migrações legíveis, o mesmo Postgres no notebook, auditoria e backup.',
    nivel: 'intermediário',
    origem: 'Intranet SEDSODH',
    aulas: [
      {
        id: '6-1',
        titulo: 'Migrações SQL legíveis com Drizzle',
        resumo:
          'Mudanças no banco são feitas por arquivos SQL numerados, aplicados uma vez e em ordem, fáceis de revisar.',
        aiTip:
          'Peça à IA: "Compare Drizzle e Prisma para uma API NestJS com PostgreSQL, focando em consultas tipadas, migrações em SQL puro e geração de código, e diga quando cada um faz mais sentido."',
        conteudo: `
          <h2>O banco evolui em passos pequenos e revisáveis</h2>
          <p>A intranet usa PostgreSQL com <strong>Drizzle ORM</strong>. O motivo registrado: "consultas tipadas sem geração de código; migrações SQL legíveis".</p>
          <p>As migrações são arquivos <code>.sql</code> numerados numa pasta, aplicados em ordem e uma única vez cada. Uma tabela <code>_migracoes</code> guarda quais já rodaram:</p>
          <pre><code>CREATE TABLE IF NOT EXISTS _migracoes (
  nome text PRIMARY KEY,
  aplicada_em timestamptz NOT NULL DEFAULT now()
);</code></pre>
          <h3>Por que SQL legível importa</h3>
          <ul>
          <li>Na revisão, você lê exatamente o que vai acontecer com o banco de produção.</li>
          <li>Migração nunca é editada depois de aplicada: errou, escreve a próxima corrigindo.</li>
          <li>Quando a IA gera uma migração, ela é curta o bastante para ser conferida linha a linha.</li>
          </ul>
        `,
      },
      {
        id: '6-2',
        titulo: 'PGlite: o mesmo Postgres no notebook',
        resumo:
          'PGlite é um PostgreSQL que roda dentro do Node, ótimo para desenvolver sem instalar um banco.',
        aiTip:
          'Peça à IA: "Explique o que é o PGlite (Postgres em WebAssembly) e mostre como fazer uma API Node usar PostgreSQL em produção e PGlite em desenvolvimento com o mesmo código Drizzle."',
        conteudo: `
          <h2>Desenvolver sem instalar banco nem Docker</h2>
          <p>Instalar PostgreSQL no Windows de uma secretaria nem sempre é possível. A intranet resolveu assim: se a variável <code>DATABASE_URL</code> estiver vazia, a API sobe com o <strong>PGlite</strong>, um Postgres compilado para WebAssembly que grava num arquivo local.</p>
          <pre><code>if (env.DATABASE_URL) {
  // produção: PostgreSQL de verdade (pool do node-postgres)
} else {
  // desenvolvimento: PGlite em data/pglite, mesmo SQL, mesmo Drizzle
}</code></pre>
          <p>O mesmo SQL e as mesmas consultas rodam nos dois. As migrações também. Quem clona o repositório roda <code>npm start</code> e tem a API funcionando em minutos.</p>
          <h3>O cuidado</h3>
          <p>PGlite é para desenvolvimento e testes. Em produção, um Postgres de verdade, com backup e monitoramento. O código avisa no log quando está usando o PGlite, para ninguém confundir.</p>
        `,
      },
      {
        id: '6-3',
        titulo: 'Auditoria: quem, o quê, quando (nunca o conteúdo)',
        resumo:
          'O sistema anota quem fez o quê e quando, mas não copia o conteúdo, para não guardar dados pessoais sem necessidade.',
        aiTip:
          'Peça à IA: "Modele uma tabela de auditoria para um sistema público que atenda à LGPD: o que registrar, o que nunca registrar e por quanto tempo guardar."',
        conteudo: `
          <h2>Prestação de contas sem vazar dado pessoal</h2>
          <p>Num sistema público, alguém vai perguntar "quem mudou isso?". A intranet registra cada ação numa tabela de auditoria: <strong>quem</strong> (login), <strong>o quê</strong> (ação e alvo), <strong>quando</strong> e de qual IP.</p>
          <blockquote>Auditoria registra quem, o quê e quando: nunca o conteúdo.</blockquote>
          <p>Guardar o conteúdo (o texto do chamado, o PDF enviado) transformaria a auditoria num segundo banco de dados pessoais, com todos os riscos da LGPD e nenhum benefício para a prestação de contas.</p>
          <h3>Dois detalhes de implementação</h3>
          <ul>
          <li>Falha ao gravar a auditoria <strong>não derruba</strong> a requisição, mas fica no log do servidor.</li>
          <li>O uso anônimo das ferramentas na rede interna também é auditado, pelo IP.</li>
          </ul>
        `,
      },
      {
        id: '6-4',
        titulo: 'Backup que você já restaurou',
        resumo:
          'Backup bom é automático, guardado em outro lugar e testado de verdade com uma restauração.',
        aiTip:
          'Peça à IA: "Escreva um roteiro de backup diário de PostgreSQL em Docker Compose, com retenção de 14 dias, e um procedimento para testar a restauração num banco separado."',
        conteudo: `
          <h2>Backup não testado é só uma esperança</h2>
          <p>O Docker Compose da intranet tem um serviço só para backup diário do banco. Mas o backup só vale alguma coisa no dia em que você precisa dele, e é tarde para descobrir que o arquivo estava vazio.</p>
          <h3>Rotina mínima</h3>
          <ol>
          <li><strong>Diário e automático:</strong> <code>pg_dump</code> agendado, com data no nome do arquivo.</li>
          <li><strong>Retenção:</strong> apagar os antigos (14 dias, por exemplo) para não lotar o disco.</li>
          <li><strong>Fora da máquina:</strong> uma cópia em outro lugar. Se o servidor queimar, o backup vai junto.</li>
          <li><strong>Teste de restauração:</strong> uma vez por mês, restaurar num banco separado e abrir algumas telas.</li>
          </ol>
          <p>Escreva o procedimento de restauração na documentação enquanto está calmo. No dia do problema, ninguém vai lembrar dos parâmetros do <code>pg_restore</code>.</p>
        `,
      },
    ],
  },
  {
    id: '7',
    titulo: 'Login Corporativo',
    descricao:
      'Active Directory por LDAP, sessão em cookie httpOnly e permissões por papel, módulo e escopo.',
    nivel: 'intermediário',
    origem: 'Intranet SEDSODH',
    aulas: [
      {
        id: '7-1',
        titulo: 'LDAP sem guardar senha',
        resumo:
          'A intranet pergunta ao Active Directory se a senha está certa e não guarda senha nenhuma.',
        aiTip:
          'Peça à IA: "Explique o fluxo de autenticação LDAP com conta de serviço (bind de serviço, busca do usuário, bind com a senha do usuário) e por que o sistema nunca precisa guardar a senha de ninguém."',
        conteudo: `
          <h2>Quem confere a senha é o AD, não a intranet</h2>
          <p>A intranet não tem tabela de senhas. O login acontece em três passos contra o Active Directory, sempre por LDAPS (LDAP com TLS):</p>
          <ol>
          <li><strong>Bind de serviço:</strong> a API entra no AD com uma conta técnica, só de leitura.</li>
          <li><strong>Busca:</strong> encontra o usuário pelo login e lê nome, e-mail e grupos.</li>
          <li><strong>Bind do usuário:</strong> tenta entrar no AD com o login e a senha digitados. Se o AD aceitar, a senha está certa.</li>
          </ol>
          <p>A senha passa pela API, vai para o AD e é descartada. Não fica em banco, log nem memória depois da requisição.</p>
          <h3>O que isso resolve</h3>
          <ul>
          <li>A pessoa usa a mesma senha do Windows, e trocar a senha no AD já vale na intranet.</li>
          <li>Desligou a conta no AD? O acesso à intranet acaba junto.</li>
          <li>Vazamento do banco da intranet não expõe senha nenhuma.</li>
          </ul>
        `,
      },
      {
        id: '7-2',
        titulo: 'JWT em cookie httpOnly',
        resumo:
          'Depois do login, a sessão fica num cookie que o JavaScript da página não consegue ler, o que dificulta o roubo.',
        aiTip:
          'Peça à IA: "Compare guardar um JWT no localStorage e num cookie httpOnly, SameSite=Strict e Secure, explicando os riscos de XSS e CSRF em cada caso."',
        conteudo: `
          <h2>O token que o JavaScript não consegue ler</h2>
          <p>Depois do login, a API gera um JWT e o entrega num <strong>cookie</strong> com três atributos:</p>
          <ul>
          <li><code>httpOnly</code>: nenhum JavaScript da página lê o cookie. Um script malicioso injetado não rouba a sessão.</li>
          <li><code>SameSite=Strict</code>: o navegador só envia o cookie em requisições do próprio site, o que fecha a porta para CSRF.</li>
          <li><code>Secure</code>: só trafega por HTTPS.</li>
          </ul>
          <p>Guardar o token no <code>localStorage</code> é mais simples, mas qualquer script que rodar na página consegue lê-lo. Num sistema com dados de servidores públicos, essa troca não compensa.</p>
          <h3>E o front, como sabe quem está logado?</h3>
          <p>Pergunta à API (<code>GET /api/auth/sessao</code>) ao abrir. A resposta traz nome, papel e módulos, sem o token. O Angular guarda isso num signal e monta o menu.</p>
        `,
      },
      {
        id: '7-3',
        titulo: 'Papel, módulos e escopo',
        resumo:
          'As permissões respondem três perguntas: o que a pessoa faz, quais áreas vê e sobre quais dados pode agir.',
        aiTip:
          'Peça à IA: "Modele permissões para um sistema interno com três dimensões: papel (admin, gestor, colaborador), módulos liberados e escopo (só o próprio setor ou todos). Mostre a tabela e a checagem no guard."',
        conteudo: `
          <h2>Três perguntas antes de liberar</h2>
          <p>"Pode ou não pode" é pouco para uma secretaria inteira. A intranet responde três perguntas:</p>
          <ul>
          <li><strong>Papel:</strong> o que a pessoa faz no sistema (administra, publica, só usa).</li>
          <li><strong>Módulos:</strong> quais áreas ela enxerga (Comunicação, TI, Financeiro...).</li>
          <li><strong>Escopo:</strong> sobre quais dados ela age (o próprio setor ou todos).</li>
          </ul>
          <p>Uma pessoa da Ascom pode ser <em>gestora</em> no módulo Comunicação e ver só o próprio setor nos chamados. A combinação cobre casos reais sem criar um papel novo para cada exceção.</p>
          <h3>De onde vem cada coisa</h3>
          <p>Papel e módulos vêm dos <strong>grupos do AD</strong>, mapeados numa tela de administração. Quem entra num grupo novo no AD ganha o acesso no próximo login, sem ninguém mexer na intranet.</p>
        `,
      },
      {
        id: '7-4',
        titulo: 'A tela de administração que se protege',
        resumo:
          'A tela de permissões tem travas para ninguém tirar o próprio acesso de administrador por engano.',
        aiTip:
          'Peça à IA: "Liste as travas de segurança que uma tela de administração de permissões precisa ter para evitar que um administrador se bloqueie ou deixe o sistema sem nenhum administrador."',
        conteudo: `
          <h2>O erro mais fácil de cometer é tirar o próprio acesso</h2>
          <p>Na tela que mapeia grupos do AD para papéis e módulos, um clique errado pode deixar o sistema sem administrador. Por isso a API recusa duas operações:</p>
          <ul>
          <li>Remover o papel de administrador do grupo ao qual <strong>você mesmo</strong> pertence.</li>
          <li>Deixar o sistema sem nenhum grupo administrador.</li>
          </ul>
          <p>A recusa vem com explicação: "esta mudança removeria o seu próprio acesso de administrador". De novo, a regra mora na API; a tela só avisa antes.</p>
          <h3>Outras travas que valem a pena</h3>
          <ul>
          <li>Toda mudança de permissão vai para a auditoria (quem mudou, o quê, quando).</li>
          <li>Uma conta de emergência documentada, guardada fora do sistema, para o dia em que tudo der errado.</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: '8',
    titulo: 'API de Dados com Python',
    descricao:
      'FastAPI, coletores que não quebram quando a fonte muda, snapshots imutáveis e testes de contrato.',
    nivel: 'intermediário',
    origem: 'OPI-RJ e OPI API',
    aulas: [
      {
        id: '8-1',
        titulo: 'FastAPI e Pydantic: o contrato vira código',
        resumo:
          'FastAPI é uma forma de fazer APIs em Python em que o modelo dos dados já valida e documenta tudo.',
        aiTip:
          'Peça à IA: "Crie um modelo Pydantic para um indicador público (município, ano, valor, fonte) e uma rota FastAPI que o devolve, mostrando como a documentação OpenAPI é gerada automaticamente."',
        conteudo: `
          <h2>O Observatório e a sua API</h2>
          <p>O OPI-RJ (Observatório da Pessoa Idosa do Rio de Janeiro) mostra indicadores dos 92 municípios do estado. Por trás do portal, a <strong>OPI API</strong>, em Python com FastAPI, coleta, cruza e publica os dados.</p>
          <p>No FastAPI, o modelo Pydantic é ao mesmo tempo validação, tipagem e documentação:</p>
          <pre><code>class Indicador(BaseModel):
    model_config = ConfigDict(extra="allow")
    municipio: str
    ano: int
    valor: float | None
    fonte: str</code></pre>
          <p>A rota que devolve <code>Indicador</code> ganha validação da resposta e uma página <code>/docs</code> gerada sozinha.</p>
          <h3>Por que <code>extra="allow"</code></h3>
          <p>Fontes públicas acrescentam colunas sem avisar. Com <code>extra="allow"</code>, um campo novo passa adiante em vez de derrubar a coleta. O contrato garante o mínimo; o resto não quebra nada.</p>
        `,
      },
      {
        id: '8-2',
        titulo: 'Coletores com cache e plano B',
        resumo:
          'Quando uma fonte pública cai, o coletor usa o último dado bom e avisa a data dele.',
        aiTip:
          'Peça à IA: "Escreva um coletor Python que baixa dados de uma API pública com timeout e novas tentativas, guarda o último resultado bom e usa esse resultado quando a fonte estiver fora do ar, registrando o aviso."',
        conteudo: `
          <h2>A fonte vai cair. A pergunta é o que você faz</h2>
          <p>A OPI API depende de portais públicos que saem do ar, mudam de endereço ou ficam lentos em fim de mês. Cada coletor segue o mesmo roteiro:</p>
          <ol>
          <li>Tenta buscar com timeout e algumas novas tentativas.</li>
          <li>Deu certo? Valida e guarda como <strong>último resultado bom</strong>.</li>
          <li>Falhou? Usa o último resultado bom e <strong>registra o aviso</strong> com a data do dado.</li>
          </ol>
          <p>Assim, a queda de uma fonte deixa um indicador desatualizado (e marcado como tal), em vez de deixar o painel inteiro em branco.</p>
          <h3>Honestidade com quem lê</h3>
          <p>Dado de plano B precisa dizer que é plano B. O portal mostra a data de referência de cada indicador, e a API expõe quais fontes falharam na última coleta.</p>
        `,
      },
      {
        id: '8-3',
        titulo: 'Snapshots imutáveis e versionados',
        resumo:
          'Cada coleta gera uma cópia completa e datada dos dados, que nunca é alterada depois.',
        aiTip:
          'Peça à IA: "Explique o padrão de snapshots imutáveis para dados publicados (cada coleta gera uma versão nova e nunca sobrescreve a anterior) e como servir sempre a versão mais recente."',
        conteudo: `
          <h2>Dado publicado não se reescreve</h2>
          <p>Cada coleta da OPI API gera um <strong>snapshot</strong>: um retrato completo dos dados naquele momento, salvo com data. O snapshot de ontem nunca é alterado; a coleta de hoje gera outro.</p>
          <h3>O que isso garante</h3>
          <ul>
          <li><strong>Reprodutibilidade:</strong> um relatório citando os dados de março pode ser conferido depois, porque março continua lá.</li>
          <li><strong>Desfazer fácil:</strong> a coleta de hoje veio estranha? Aponte de volta para o snapshot anterior.</li>
          <li><strong>Comparação:</strong> diferenças entre snapshots mostram o que a fonte mudou, inclusive mudanças silenciosas.</li>
          </ul>
          <p>A publicação é <strong>atômica</strong>: o snapshot novo é escrito por inteiro e só então vira o "atual". Ninguém nunca lê um arquivo pela metade.</p>
        `,
      },
      {
        id: '8-4',
        titulo: 'Testes de contrato e monitor de lacunas',
        resumo:
          'Testes de contrato conferem se a API continua entregando os dados no formato que as telas esperam.',
        aiTip:
          'Peça à IA: "Escreva testes de contrato em pytest que conferem a forma da resposta de uma API de indicadores (campos, tipos, 92 municípios) usando dados de exemplo versionados, sem depender da internet."',
        conteudo: `
          <h2>Testar a forma, não só o código</h2>
          <p>O portal do OPI-RJ depende do formato que a API devolve. Se um campo some ou muda de tipo, o mapa quebra. Os <strong>testes de contrato</strong> conferem exatamente isso:</p>
          <ul>
          <li>Cada rota devolve os campos esperados, com os tipos esperados.</li>
          <li>Os 92 municípios estão presentes, com o código do IBGE certo.</li>
          <li>Os testes rodam sobre uma <strong>semente versionada</strong> (dados de exemplo no repositório), sem internet e sempre com o mesmo resultado.</li>
          </ul>
          <h3>O monitor de lacunas</h3>
          <p>Teste verde não garante dado completo. Um relatório separado lista as lacunas: municípios sem valor, anos faltando, indicadores com dado muito antigo. É o que transforma "a API está no ar" em "a API está dizendo a verdade".</p>
          <p>Este site usa a mesma ideia: um teste confere o contrato do conteúdo de todas as aulas.</p>
        `,
      },
    ],
  },
  {
    id: '9',
    titulo: 'Automação e Entrega',
    descricao:
      'GitHub Actions agendado, CI que impede o erro de chegar, Docker Compose e o que a Vercel ensinou.',
    nivel: 'intermediário',
    origem: 'OPI API e sites os.eti.br',
    aulas: [
      {
        id: '9-1',
        titulo: 'GitHub Actions como agendador',
        resumo:
          'O GitHub Actions roda tarefas em horários marcados, como coletar dados toda segunda, sem você manter um servidor.',
        aiTip:
          'Peça à IA: "Escreva um workflow do GitHub Actions que roda um coletor Python toda segunda-feira, faz commit dos dados novos só se algo mudou e não falha a execução inteira quando uma fonte está fora do ar."',
        conteudo: `
          <h2>Um servidor de tarefas que você não precisa manter</h2>
          <p>As coletas da OPI API não rodam num servidor próprio: rodam no <strong>GitHub Actions</strong>, com agendamento:</p>
          <pre><code>on:
  schedule:
    - cron: '0 6 * * 1'   # toda segunda, 06:00 UTC
  workflow_dispatch:      # e um botão para rodar na mão</code></pre>
          <h3>Três detalhes que fazem a diferença</h3>
          <ul>
          <li><strong><code>continue-on-error</code> por fonte:</strong> uma fonte fora do ar não impede as outras de atualizarem.</li>
          <li><strong>Commit só se mudou:</strong> nada de histórico cheio de commits vazios.</li>
          <li><strong>Frequência por fonte:</strong> dados semanais toda semana, dados anuais uma vez por mês. Ninguém precisa bater num portal público todo dia.</li>
          </ul>
          <p>O histórico do Git vira, de brinde, o registro de quando cada dado mudou.</p>
        `,
      },
      {
        id: '9-2',
        titulo: 'CI: o erro para antes de chegar',
        resumo:
          'A cada envio de código, um robô compila e testa tudo; se algo quebrar, ele avisa antes de ir para o ar.',
        aiTip:
          'Peça à IA: "Monte um workflow de CI para um projeto Angular que roda build, testes e uma checagem de arquivo gerado (falha se alguém esqueceu de regenerar), e explique a ordem dos passos."',
        conteudo: `
          <h2>Cada push passa pela mesma peneira</h2>
          <p>Todos os sites da família os.eti.br rodam o mesmo CI a cada push: instalar com <code>npm ci</code>, build de produção, testes. Se algo falha, o GitHub marca o commit em vermelho antes de alguém perceber no site.</p>
          <h3>Conferir o que é gerado</h3>
          <p>Alguns arquivos são gerados por script (o middleware da Vercel, por exemplo). O CI regenera e compara:</p>
          <pre><code>- run: npm run middleware -- --conferir</code></pre>
          <p>Se alguém mudou a fonte e esqueceu de regenerar, o CI falha com a mensagem de como corrigir.</p>
          <h3>E uma checagem semanal</h3>
          <p>Links externos quebram sozinhos, sem ninguém mexer no código. Um workflow semanal confere todos e abre o alerta. O problema aparece numa segunda-feira calma, e não na reclamação de um leitor.</p>
        `,
      },
      {
        id: '9-3',
        titulo: 'Docker Compose para o sistema inteiro',
        resumo:
          'O Docker Compose descreve todas as peças do sistema num arquivo e liga tudo com um comando.',
        aiTip:
          'Peça à IA: "Escreva um docker-compose.yml para Nginx, API Node, PostgreSQL e um serviço de backup diário, com rede interna, volumes persistentes e só o Nginx exposto para fora."',
        conteudo: `
          <h2>Um comando sobe tudo, do mesmo jeito em qualquer máquina</h2>
          <p>A intranet roda em produção com Docker Compose. O arquivo descreve cada peça:</p>
          <ul>
          <li><strong>nginx:</strong> a única porta aberta para a rede; entrega o front e repassa <code>/api</code>.</li>
          <li><strong>api:</strong> o NestJS, que só o Nginx enxerga.</li>
          <li><strong>db:</strong> o PostgreSQL, com volume persistente.</li>
          <li><strong>backup:</strong> o <code>pg_dump</code> diário.</li>
          <li><strong>pdf:</strong> o serviço de PDF, só na rede interna do Docker.</li>
          </ul>
          <p>Os arquivos que a pessoa envia para as ferramentas de PDF vão do navegador para a API e da API para o serviço de PDF, sem sair da rede. Nenhum serviço externo recebe documento da secretaria.</p>
          <h3>Segredos fora do arquivo</h3>
          <p>O compose lê variáveis de um <code>.env</code> que nunca entra no Git. No repositório fica só o <code>.env.example</code>, com os nomes e nenhum valor real.</p>
        `,
      },
      {
        id: '9-4',
        titulo: 'Deploy na Vercel: CSP e middleware',
        resumo:
          'Duas lições de publicação: a regra de segurança bloqueava o próprio Angular, e um arquivo do middleware precisava ir empacotado.',
        aiTip:
          'Peça à IA: "Escreva uma Content-Security-Policy para um app Angular publicado na Vercel que proíbe script inline, e explique por que o Angular precisa de inlineCritical: false para funcionar com ela."',
        conteudo: `
          <h2>Duas lições que custaram um site fora do ar</h2>
          <p>Os sites estáticos da família (este incluído) ficam na Vercel, com uma CSP rígida no <code>vercel.json</code>. Duas coisas aprendidas na prática:</p>
          <h3>1. A CSP bloqueia o próprio Angular</h3>
          <p>O build de produção do Angular coloca um pequeno script inline para carregar o CSS crítico. Com <code>script-src 'self'</code>, ele é bloqueado e o estilo some. A correção é desligar esse recurso no <code>angular.json</code>:</p>
          <pre><code>"optimization": { "styles": { "minify": true, "inlineCritical": false } }</code></pre>
          <h3>2. O middleware precisa ir num arquivo só</h3>
          <p>Um <code>middleware.ts</code> que importava outro arquivo funcionou no teste local e derrubou a produção com erro 500: na Vercel, aquele import não foi empacotado. Desde então, o middleware é gerado por script (esbuild) num único arquivo, e o CI confere se está em dia.</p>
          <p>A regra que ficou: depois de publicar, abra o site de verdade e confira o console. "O build passou" não é "o site funciona".</p>
        `,
      },
    ],
  },
  {
    id: '10',
    titulo: 'Resiliência e Produto',
    descricao:
      'Lidar com servidor que dorme, interface guiada por dados, avaliação honesta e documentação para quem vem depois.',
    nivel: 'intermediário',
    origem: 'OPI-RJ, intranet e este site',
    aulas: [
      {
        id: '10-1',
        titulo: 'Quando o servidor dorme: cold start',
        resumo:
          'Servidores gratuitos dormem; a tela tenta de novo com calma, mostra o último dado guardado e explica a espera.',
        aiTip:
          'Peça à IA: "Implemente no front-end uma chamada a uma API que pode estar acordando (cold start de até 50 segundos), com novas tentativas espaçadas, mensagem de espera para o usuário e uso do último resultado guardado."',
        conteudo: `
          <h2>A primeira visita do dia demora</h2>
          <p>A OPI API roda num plano gratuito que <strong>desliga o servidor</strong> depois de um tempo sem uso. A primeira requisição do dia acorda o servidor e pode levar quase um minuto.</p>
          <h3>O que o portal faz enquanto isso</h3>
          <ul>
          <li><strong>Novas tentativas espaçadas:</strong> espera 1,5 s, depois 3 s, depois 4,5 s (<code>1500 * (i + 1)</code>), em vez de desistir na primeira falha.</li>
          <li><strong>Mostra o que já tem:</strong> o último resultado bom fica guardado no navegador e aparece na hora, marcado como "atualizando".</li>
          <li><strong>Explica a espera:</strong> "O servidor está acordando, isso leva alguns segundos" é melhor do que um spinner eterno.</li>
          </ul>
          <p>Plano gratuito não é desculpa para experiência ruim. É uma restrição de projeto, como qualquer outra.</p>
        `,
      },
      {
        id: '10-2',
        titulo: 'Interface guiada por dados',
        resumo:
          'Em vez de uma tela para cada coisa, uma lista de dados e um componente que monta as telas a partir dela.',
        aiTip:
          'Peça à IA: "Transforme esta lista de cards escrita à mão no template Angular numa lista de dados tipada com @for, de forma que adicionar um item novo seja só acrescentar um objeto no array."',
        conteudo: `
          <h2>Acrescentar uma linha, não uma tela</h2>
          <p>As 17 ferramentas de PDF e imagem da intranet não têm 17 telas. Têm uma lista de dados (nome, descrição, campos, rota da API) e um componente que monta o formulário a partir dela. Ferramenta nova é um objeto novo na lista.</p>
          <p>O mesmo vale para este site: as aulas, a pilha e as decisões estão em arquivos de dados puros. O Angular mostra; o middleware usa os mesmos dados para as prévias e o sitemap; o teste confere o contrato.</p>
          <h3>Os ganhos</h3>
          <ul>
          <li>Uma única fonte de verdade para o site, o middleware e os testes.</li>
          <li>Revisão mais fácil: mudança de conteúdo é mudança de dado, não de template.</li>
          <li>A IA erra menos quando o padrão está explícito no arquivo de dados.</li>
          </ul>
        `,
      },
      {
        id: '10-3',
        titulo: 'Avaliar com honestidade',
        resumo:
          'Escrever o que ainda está frágil é parte do trabalho, e a IA ajuda quando você pede franqueza.',
        aiTip:
          'Peça à IA: "Faça uma avaliação honesta deste projeto: o que está bom, o que é frágil, o que está faltando e o que você faria primeiro. Não suavize."',
        conteudo: `
          <h2>Documentar o que ainda não está bom</h2>
          <p>A documentação da intranet tem um roadmap com o que está pronto, o que depende da TI e o que ainda é frágil. Os pedidos à equipe de infraestrutura têm um arquivo próprio, com o porquê de cada um.</p>
          <h3>Perguntas de uma avaliação honesta</h3>
          <ul>
          <li>O que acontece se a pessoa que fez sair de férias?</li>
          <li>Qual parte depende de um serviço que pode mudar sem aviso?</li>
          <li>O que foi testado em produção e o que só funcionou no notebook?</li>
          <li>O que um usuário com leitor de tela consegue fazer?</li>
          </ul>
          <p>A IA ajuda muito aqui, desde que você peça franqueza. "Está bom?" recebe elogio; "o que você faria primeiro e por quê?" recebe trabalho.</p>
        `,
      },
      {
        id: '10-4',
        titulo: 'Documentar para a próxima sessão',
        resumo:
          'Um arquivo curto com comandos, regras e lições ajuda a próxima pessoa, ou a próxima IA, a continuar o projeto.',
        aiTip:
          'Peça à IA: "Escreva um arquivo de instruções para agentes de IA (CLAUDE.md) deste projeto com: o que ele é, comandos, onde ficam as coisas, regras de código e o que nunca fazer. Máximo de 40 linhas."',
        conteudo: `
          <h2>Quem vem depois pode ser você, ou uma IA</h2>
          <p>Todo projeto desta família tem um <code>.claude/CLAUDE.md</code> curto: o que o projeto é, os comandos, onde ficam as coisas e as regras que não podem ser quebradas. Um agente de IA lê esse arquivo antes de começar, e uma pessoa nova também ganha tempo com ele.</p>
          <h3>O que entra</h3>
          <ul>
          <li>Comandos para rodar, testar e publicar.</li>
          <li>Onde ficam dados, estilos e configurações.</li>
          <li>Regras do projeto (acessibilidade, CSP, padrões do Angular).</li>
          <li>Lições aprendidas: "o middleware é gerado, nunca edite à mão".</li>
          </ul>
          <h3>O que fica de fora</h3>
          <p>Segredos, endereços internos e qualquer coisa que não possa ser pública. A documentação de um repositório aberto é tão pública quanto o site.</p>
        `,
      },
    ],
  },
  {
    id: '11',
    titulo: 'Mercado: Qualidade e Operação',
    descricao:
      'O que as vagas pedem além do código: tipos de ponta a ponta, testes no navegador, observabilidade e segurança.',
    nivel: 'avançado',
    origem: 'Tendência de mercado',
    aulas: [
      {
        id: '11-1',
        titulo: 'Tipos de ponta a ponta com OpenAPI',
        resumo:
          'A API descreve o próprio formato num documento padrão, e a tela gera os tipos a partir dele para não quebrar em silêncio.',
        aiTip:
          'Peça à IA: "Mostre como gerar automaticamente os tipos TypeScript de um front Angular a partir do OpenAPI de uma API (NestJS ou FastAPI), e como o CI pode falhar quando o contrato muda sem o front acompanhar."',
        conteudo: `
          <h2>O front quebra quando a API muda em silêncio</h2>
          <p>Um campo renomeado na API e o front só descobre em produção. A resposta que o mercado adotou é tratar o contrato como fonte única: a API publica um documento <strong>OpenAPI</strong> e o front <strong>gera os tipos</strong> a partir dele.</p>
          <ul>
          <li><strong>FastAPI</strong> gera o OpenAPI sozinho, a partir dos modelos Pydantic.</li>
          <li><strong>NestJS</strong> gera com o pacote <code>@nestjs/swagger</code>, a partir dos DTOs.</li>
          <li>No front, ferramentas como <code>openapi-typescript</code> transformam o documento em tipos.</li>
          </ul>
          <pre><code>npx openapi-typescript http://localhost:3000/api-json -o src/app/api.d.ts</code></pre>
          <h3>Onde isso encaixa no fluxo</h3>
          <p>Gere os tipos no CI e compare com os do repositório, como este site faz com o middleware. Se a API mudou e o front não acompanhou, o build falha antes do deploy. Em times que usam TypeScript dos dois lados, alternativas como tRPC compartilham os tipos direto, sem documento intermediário.</p>
        `,
      },
      {
        id: '11-2',
        titulo: 'Testes de ponta a ponta com Playwright',
        resumo:
          'Playwright abre um navegador de verdade e testa o caminho que a pessoa faz, clicando e digitando.',
        aiTip:
          'Peça à IA: "Escreva um teste Playwright que faz login, abre um formulário, envia e confere a mensagem de sucesso, usando seletores por papel e rótulo (getByRole, getByLabel) em vez de classes CSS."',
        conteudo: `
          <h2>Testar como a pessoa usa</h2>
          <p>Teste de unidade confere uma função. Teste de ponta a ponta (E2E) abre um navegador de verdade e faz o caminho completo: clicar, digitar, esperar a API, conferir a tela. O <strong>Playwright</strong> virou o padrão do mercado para isso.</p>
          <pre><code>test('abre um chamado', async ({ page }) =&gt; {
  await page.goto('/chamados/novo');
  await page.getByLabel('Assunto').fill('Impressora sem toner');
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.getByRole('status')).toHaveText(/chamado aberto/i);
});</code></pre>
          <h3>Seletor acessível é seletor estável</h3>
          <p><code>getByRole</code> e <code>getByLabel</code> encontram elementos como um leitor de tela encontraria. Se o teste não acha o botão pelo nome, talvez quem usa leitor de tela também não ache. Teste e acessibilidade melhoram juntos.</p>
          <h3>Quanto testar</h3>
          <p>Poucos testes E2E, nos caminhos que não podem quebrar (login, o fluxo principal, pagamento). O resto fica com testes de unidade e de contrato, que são mais rápidos.</p>
        `,
      },
      {
        id: '11-3',
        titulo: 'Observabilidade: logs, métricas e rastros',
        resumo:
          'Logs, métricas e rastros mostram o que está acontecendo no sistema sem precisar esperar alguém reclamar.',
        aiTip:
          'Peça à IA: "Explique a diferença entre logs, métricas e rastros (traces), e mostre como instrumentar uma API Node com OpenTelemetry para ver quanto tempo cada requisição passa no banco e em serviços externos."',
        conteudo: `
          <h2>Saber o que está acontecendo sem perguntar ao usuário</h2>
          <p>"Está lento" é uma reclamação; "a consulta ao GLPI está levando 4 segundos desde ontem" é um diagnóstico. A diferença é <strong>observabilidade</strong>, que se apoia em três sinais:</p>
          <ul>
          <li><strong>Logs:</strong> o que aconteceu, evento por evento. Melhor em formato estruturado (JSON), com um id da requisição.</li>
          <li><strong>Métricas:</strong> números ao longo do tempo (requisições por minuto, taxa de erro, tempo de resposta).</li>
          <li><strong>Rastros:</strong> o caminho de uma requisição pelas camadas, com o tempo de cada uma. A figura da página inicial deste site é um rastro.</li>
          </ul>
          <h3>OpenTelemetry, o padrão aberto</h3>
          <p>O <strong>OpenTelemetry</strong> instrumenta a aplicação uma vez e envia os dados para qualquer ferramenta (Grafana, Jaeger, Datadog e outras). Trocar de fornecedor não exige reescrever a instrumentação. Bibliotecas comuns, como HTTP e drivers de banco, já vêm com instrumentação automática.</p>
        `,
      },
      {
        id: '11-4',
        titulo: 'Segurança: o OWASP Top 10 na prática',
        resumo:
          'O OWASP Top 10 é a lista das falhas de segurança mais comuns na web, e a maioria se evita com hábitos simples.',
        aiTip:
          'Peça à IA: "Revise esta rota de API contra o OWASP Top 10: controle de acesso, injeção, falhas de autenticação, configuração e registro. Liste o que encontrou por ordem de gravidade."',
        conteudo: `
          <h2>A lista que todo full-stack deveria conhecer</h2>
          <p>O <strong>OWASP Top 10</strong> reúne as falhas mais encontradas em aplicações web. Muitas já apareceram neste curso:</p>
          <ul>
          <li><strong>Controle de acesso quebrado</strong> (o primeiro da lista): o guard que só existe no front. Aula 4-3.</li>
          <li><strong>Injeção:</strong> montar SQL concatenando texto do usuário. ORMs e consultas parametrizadas resolvem. Aula 2-5.</li>
          <li><strong>Falhas de criptografia:</strong> senha trafegando sem HTTPS. Aula 5-3.</li>
          <li><strong>Configuração insegura:</strong> CSP ausente, mensagens de erro com detalhes internos.</li>
          <li><strong>Falhas de registro e monitoramento:</strong> ataque que ninguém vê. Aula 6-3.</li>
          </ul>
          <h3>Segurança é um hábito de revisão</h3>
          <p>Peça à IA para revisar cada rota nova contra a lista, e rode <code>npm audit</code> ou <code>pip-audit</code> no CI para dependências com falhas conhecidas. A IA também erra em segurança: ela é uma segunda leitura, não a única.</p>
        `,
      },
    ],
  },
  {
    id: '12',
    titulo: 'Mercado: IA e Nuvem',
    descricao:
      'IA dentro do produto, login moderno, containers além do Compose e quando o serverless compensa.',
    nivel: 'avançado',
    origem: 'Tendência de mercado',
    aulas: [
      {
        id: '12-1',
        titulo: 'IA dentro do produto: a API chama o modelo',
        resumo:
          'Para usar IA no produto, a sua API chama o modelo com a chave guardada no servidor, controlando custo e dados pessoais.',
        aiTip:
          'Peça à IA: "Desenhe uma rota de API que chama um modelo de linguagem para resumir um texto, com a chave só no servidor, limite de uso por pessoa, timeout e tratamento de resposta inválida."',
        conteudo: `
          <h2>A mesma regra de sempre: credencial não mora no navegador</h2>
          <p>Recursos de IA (resumir, classificar, responder perguntas) viraram item comum em produto. A arquitetura é a da aula 3-2: o navegador fala com a <strong>sua</strong> API, e a API chama o modelo com a chave guardada no servidor.</p>
          <h3>O que muda quando há um modelo no caminho</h3>
          <ul>
          <li><strong>Custo por uso:</strong> cada chamada custa. Limite por pessoa e por minuto, e guarde em cache respostas repetidas.</li>
          <li><strong>Latência:</strong> respostas levam segundos. Mostre o texto chegando aos poucos (streaming) em vez de uma tela parada.</li>
          <li><strong>Saída não confiável:</strong> valide o formato antes de usar, como qualquer dado externo. Peça JSON e confira com um modelo Pydantic ou um schema.</li>
          <li><strong>Dados pessoais:</strong> o que vai no prompt sai do seu servidor. Pela LGPD, envie só o necessário.</li>
          </ul>
        `,
      },
      {
        id: '12-2',
        titulo: 'RAG e busca por significado com pgvector',
        resumo:
          'RAG faz a IA responder a partir dos seus documentos, buscando os trechos mais parecidos com a pergunta.',
        aiTip:
          'Peça à IA: "Explique RAG (geração aumentada por recuperação) e mostre como guardar embeddings no PostgreSQL com pgvector e buscar os trechos mais parecidos com uma pergunta."',
        conteudo: `
          <h2>Responder com os seus documentos, não com a memória do modelo</h2>
          <p>Um modelo não conhece os normativos da sua secretaria. A técnica <strong>RAG</strong> resolve assim:</p>
          <ol>
          <li>Os documentos são divididos em trechos, e cada trecho vira um <strong>embedding</strong> (um vetor de números que representa o significado).</li>
          <li>Na pergunta, busca-se os trechos de significado mais próximo.</li>
          <li>O modelo recebe a pergunta junto com esses trechos e responde a partir deles, citando a fonte.</li>
          </ol>
          <h3>Sem banco novo</h3>
          <p>A extensão <strong>pgvector</strong> guarda e busca vetores dentro do próprio PostgreSQL. Para muitos sistemas, isso evita adotar um banco vetorial separado: os trechos ficam ao lado dos dados que já existem, com as mesmas permissões e o mesmo backup.</p>
          <pre><code>SELECT trecho FROM documentos
ORDER BY embedding &lt;=&gt; $1   -- distância até o vetor da pergunta
LIMIT 5;</code></pre>
        `,
      },
      {
        id: '12-3',
        titulo: 'Login moderno: OIDC e passkeys',
        resumo:
          'Os logins modernos entregam a conferência da senha a um provedor confiável ou trocam a senha por uma chave no aparelho.',
        aiTip:
          'Peça à IA: "Compare login por LDAP direto, OpenID Connect (OIDC) com um provedor de identidade e passkeys (WebAuthn), com vantagens, riscos e quando usar cada um."',
        conteudo: `
          <h2>Para onde o login está indo</h2>
          <p>O bind LDAP da aula 7-1 funciona bem dentro de uma rede corporativa. Fora dela, o mercado padronizou duas peças:</p>
          <ul>
          <li><strong>OpenID Connect (OIDC):</strong> a aplicação não vê a senha. Ela redireciona para um provedor de identidade (Microsoft Entra ID, Google, Keycloak, gov.br), que devolve quem é a pessoa. É o "Entrar com..." que você conhece.</li>
          <li><strong>Passkeys (WebAuthn):</strong> em vez de senha, uma chave criptográfica guardada no aparelho e liberada por digital, rosto ou PIN. Não há senha para vazar nem para cair em golpe de phishing.</li>
          </ul>
          <h3>O que continua igual</h3>
          <p>Seja qual for o login, a sessão segue a aula 7-2 (cookie httpOnly) e as permissões seguem a aula 7-3. Trocar a forma de entrar não muda quem protege o dado: a API.</p>
        `,
      },
      {
        id: '12-4',
        titulo: 'Containers além do Compose',
        resumo:
          'Kubernetes coordena muitas cópias de containers em várias máquinas; para sistemas pequenos, o Compose basta.',
        aiTip:
          'Peça à IA: "Explique em linguagem simples o que o Kubernetes resolve que o Docker Compose não resolve, e me ajude a decidir se um sistema com uma API e um banco precisa dele."',
        conteudo: `
          <h2>Compose para um servidor, orquestrador para muitos</h2>
          <p>O Docker Compose da aula 9-3 sobe tudo numa máquina. Quando o sistema precisa de várias máquinas, réplicas e atualização sem parar o serviço, entra um <strong>orquestrador</strong>, e o mais usado é o <strong>Kubernetes</strong>.</p>
          <h3>O que ele faz</h3>
          <ul>
          <li>Mantém o número de cópias que você pediu e recria as que caírem.</li>
          <li>Atualiza aos poucos (rolling update), sem derrubar o serviço.</li>
          <li>Distribui as requisições entre as cópias e escala conforme a carga.</li>
          </ul>
          <h3>Quando não precisa</h3>
          <p>Uma intranet com centenas de usuários roda muito bem num servidor com Compose. Kubernetes traz custo de operação real. Saiba ler um manifesto e entender os conceitos (pod, deployment, service), porque as vagas pedem, mas adote quando o problema existir. Serviços gerenciados de containers (como Cloud Run ou o Render) ficam no meio do caminho.</p>
        `,
      },
      {
        id: '12-5',
        titulo: 'Serverless e edge: quando compensa',
        resumo:
          'Serverless cobra só pelo uso e escala sozinho, em troca de cold start, limite de tempo e dependência do fornecedor.',
        aiTip:
          'Peça à IA: "Compare hospedar uma API num servidor sempre ligado, em funções serverless e na edge, considerando custo, cold start, limite de tempo e acesso ao banco."',
        conteudo: `
          <h2>Pagar pelo uso, aceitando as regras do jogo</h2>
          <p>Em vez de um servidor ligado o tempo todo, <strong>funções serverless</strong> sobem só quando chega uma requisição. Na <strong>edge</strong>, rodam em servidores espalhados pelo mundo, perto de quem acessa. O middleware deste site é um exemplo: roda na Vercel antes da página.</p>
          <h3>O que você ganha</h3>
          <ul>
          <li>Custo perto de zero quando ninguém usa.</li>
          <li>Escala automática nos picos.</li>
          </ul>
          <h3>O que você aceita</h3>
          <ul>
          <li><strong>Cold start</strong>, como na aula 10-1.</li>
          <li>Limite de tempo por execução: tarefas longas vão para filas ou agendamentos.</li>
          <li>Conexões com banco precisam de pool externo, porque cada função abriria a sua.</li>
          <li>Dependência do fornecedor: o código fica preso às regras da plataforma.</li>
          </ul>
          <p>Para APIs com tráfego irregular, compensa. Para um sistema interno com uso constante e banco local, um servidor comum é mais simples.</p>
        `,
      },
    ],
  },
];
