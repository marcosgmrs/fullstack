// ARQUIVO GERADO por scripts/gerar-middleware.mjs a partir de src/borda/borda.ts.
// Não edite aqui: mude o .ts e rode `npm run middleware`.
//
// Middleware da Vercel: prévia das aulas para redes sociais, cartão e decisões no `curl` e sitemap.xml.

// runtime Node.js: o "edge" foi descontinuado pela Vercel (mesma correção do portfólio)
export const config = {
  matcher: ['/', '/aula/:id', '/modulos/:id', '/decisoes', '/sitemap.xml'],
  runtime: 'nodejs',
};

// src/app/dados/curso.data.ts
var MODULOS = [
  {
    id: "1",
    titulo: "Primeiros Passos",
    descricao: "Para quem sabe HTML e CSS: o que muda num sistema, JavaScript, terminal e o seu primeiro servidor.",
    nivel: "primeiros passos",
    origem: "Para quem sabe HTML",
    aulas: [
      {
        id: "1-1",
        titulo: "Do HTML ao sistema: o que muda",
        resumo: "Uma p\xE1gina HTML \xE9 igual para todo mundo; um sistema tem uma tela, um programa no servidor que decide as coisas e um banco que guarda tudo, e a API \xE9 o gar\xE7om entre eles.",
        aiTip: 'Pe\xE7a \xE0 IA: "Sei HTML e CSS. Explique, com a analogia de um restaurante, a diferen\xE7a entre uma p\xE1gina est\xE1tica e um sistema com front-end, back-end e banco de dados, sem usar jarg\xE3o."',
        conteudo: `
          <h2>Voc\xEA j\xE1 sabe a parte que as pessoas veem</h2>
          <p>Uma p\xE1gina em HTML e CSS \xE9 como um <strong>card\xE1pio impresso</strong>: bonito, organizado, mas igual para todo mundo e sem mem\xF3ria. Se voc\xEA escrever seu nome nele, ningu\xE9m mais fica sabendo.</p>
          <p>Um <strong>sistema</strong> \xE9 o restaurante inteiro:</p>
          <ul>
          <li><strong>Front-end (o sal\xE3o):</strong> o que a pessoa v\xEA e toca. \xC9 o seu HTML e CSS, mais um pouco de JavaScript para reagir aos cliques.</li>
          <li><strong>Back-end (a cozinha):</strong> um programa rodando num computador chamado <strong>servidor</strong>. Recebe os pedidos, confere se fazem sentido e prepara a resposta.</li>
          <li><strong>Banco de dados (a despensa):</strong> onde tudo fica guardado: usu\xE1rios, chamados, not\xEDcias. Sobrevive quando o servidor reinicia.</li>
          </ul>
          <p>O gar\xE7om que leva os pedidos do sal\xE3o para a cozinha e traz a resposta de volta \xE9 a <strong>API</strong>. O cliente nunca entra na cozinha, e a cozinha nunca vai at\xE9 a mesa: tudo passa pelo gar\xE7om.</p>
          <h3>Full-stack \xE9 saber andar pelo restaurante inteiro</h3>
          <p>N\xE3o \xE9 ser especialista em tudo. \xC9 entender o caminho completo o bastante para construir uma funcionalidade do come\xE7o ao fim e saber onde procurar quando algo d\xE1 errado. Este curso faz esse caminho em passos pequenos, a partir do que voc\xEA j\xE1 sabe.</p>
        `
      },
      {
        id: "1-2",
        titulo: "JavaScript para quem sabe HTML",
        resumo: "JavaScript \xE9 o que faz a p\xE1gina reagir: guarda valores em vari\xE1veis, agrupa passos em fun\xE7\xF5es e responde a eventos como cliques.",
        aiTip: 'Pe\xE7a \xE0 IA: "Sei HTML. Me ensine o m\xEDnimo de JavaScript para: guardar um valor numa vari\xE1vel, escrever uma fun\xE7\xE3o, reagir ao clique de um bot\xE3o e mudar um texto da p\xE1gina. Explique cada linha."',
        conteudo: `
          <h2>A linguagem que d\xE1 vida \xE0 p\xE1gina</h2>
          <p>HTML diz <em>o que</em> est\xE1 na p\xE1gina. CSS diz <em>como</em> aparece. <strong>JavaScript</strong> diz <em>o que acontece</em> quando a pessoa interage. Ele roda dentro do navegador, e tamb\xE9m fora dele, nos servidores.</p>
          <pre><code>&lt;p id="contador"&gt;0 cliques&lt;/p&gt;
&lt;button id="botao"&gt;Clique aqui&lt;/button&gt;

&lt;script&gt;
  // vari\xE1vel: uma caixa com um valor
  let cliques = 0;
  // pega o bot\xE3o do HTML pelo id
  const botao = document.getElementById('botao');

  // fun\xE7\xE3o: um bloco de passos com nome
  function contar() {
    cliques = cliques + 1;
    document.getElementById('contador').textContent = cliques + ' cliques';
  }

  // "quando clicar no bot\xE3o, rode contar"
  botao.addEventListener('click', contar);
&lt;/script&gt;</code></pre>
          <h3>As cinco ideias que voc\xEA vai usar o tempo todo</h3>
          <ul>
          <li><strong>Vari\xE1vel</strong> (<code>let</code>, <code>const</code>): guarda um valor. <code>const</code> n\xE3o muda; <code>let</code> pode mudar.</li>
          <li><strong>Fun\xE7\xE3o</strong>: um conjunto de passos que voc\xEA chama pelo nome.</li>
          <li><strong>Objeto</strong>: um pacote de informa\xE7\xF5es com nomes, como <code>{ nome: 'Ana', setor: 'TI' }</code>.</li>
          <li><strong>Lista</strong> (array): v\xE1rios valores em ordem, como <code>['novo', 'resolvido']</code>.</li>
          <li><strong>Evento</strong>: algo que acontece (clique, digita\xE7\xE3o) e que dispara uma fun\xE7\xE3o.</li>
          </ul>
          <p>Salve esse c\xF3digo num arquivo <code>.html</code>, abra no navegador e clique. Depois aperte F12 e abra a aba Console: \xE9 l\xE1 que o JavaScript conta o que deu errado.</p>
        `
      },
      {
        id: "1-3",
        titulo: "O terminal sem medo",
        resumo: "O terminal \xE9 uma janela para dar ordens ao computador por texto; com meia d\xFAzia de comandos voc\xEA j\xE1 navega e roda projetos.",
        aiTip: 'Pe\xE7a \xE0 IA: "Nunca usei o terminal. Me explique o que ele \xE9 e me ensine os 8 comandos mais usados por um desenvolvedor web no Windows e no Linux, com um exemplo de cada."',
        conteudo: `
          <h2>Uma conversa por texto com o computador</h2>
          <p>O <strong>terminal</strong> (no Windows, o PowerShell ou o Terminal) \xE9 uma janela onde voc\xEA digita comandos em vez de clicar. Parece antigo, mas \xE9 onde as ferramentas de desenvolvimento vivem: quase todas s\xE3o usadas assim.</p>
          <pre><code>pwd                  # onde estou? (mostra a pasta atual)
ls                   # o que tem aqui? (lista os arquivos)
cd projetos          # entra na pasta "projetos"
cd ..                # volta uma pasta
mkdir meu-site       # cria uma pasta
code .               # abre a pasta atual no VS Code
node --version       # o Node est\xE1 instalado? qual vers\xE3o?
npm start            # roda o comando "start" do projeto</code></pre>
          <p>O <code>#</code> e o que vem depois s\xE3o coment\xE1rios: est\xE3o aqui s\xF3 para explicar, n\xE3o precisa digitar.</p>
          <h3>Tr\xEAs dicas que evitam sufoco</h3>
          <ul>
          <li><strong>Tab completa</strong> nomes de pastas e arquivos. Digite <code>cd proj</code> e aperte Tab.</li>
          <li><strong>Seta para cima</strong> traz o \xFAltimo comando de volta.</li>
          <li><strong>Ctrl + C</strong> interrompe um programa que est\xE1 rodando (como um servidor).</li>
          </ul>
          <p>Leia a mensagem de erro inteira antes de se assustar. Na maioria das vezes, ela diz exatamente o que faltou.</p>
        `
      },
      {
        id: "1-4",
        titulo: "Preparando o computador: Node, VS Code e Git",
        resumo: "Node roda JavaScript fora do navegador, o npm baixa c\xF3digo pronto, o VS Code \xE9 o editor e o Git guarda o hist\xF3rico.",
        aiTip: 'Pe\xE7a \xE0 IA: "Me guie para instalar o Node.js LTS, o VS Code e o Git no meu computador (diga qual sistema eu uso) e me d\xEA os comandos para conferir se cada um foi instalado corretamente."',
        conteudo: `
          <h2>Tr\xEAs instala\xE7\xF5es e voc\xEA est\xE1 pronto</h2>
          <ul>
          <li><strong>Node.js</strong> (vers\xE3o LTS, a de suporte longo): permite rodar JavaScript fora do navegador. Vem com o <strong>npm</strong>, que baixa bibliotecas prontas para o seu projeto.</li>
          <li><strong>VS Code</strong>: o editor de c\xF3digo mais usado. Gratuito, com extens\xF5es para tudo.</li>
          <li><strong>Git</strong>: guarda o hist\xF3rico do seu c\xF3digo. A aula 2-3 ensina a usar.</li>
          </ul>
          <p>Depois de instalar, abra o terminal e confira:</p>
          <pre><code>node --version     # algo como v22.x
npm --version
git --version</code></pre>
          <h3>O que \xE9 o npm, na pr\xE1tica</h3>
          <p>Ningu\xE9m escreve tudo do zero. O npm \xE9 uma loja gratuita de c\xF3digo pronto (os <strong>pacotes</strong>). Num projeto, o arquivo <code>package.json</code> lista quais pacotes ele usa, e o comando <code>npm install</code> baixa todos para a pasta <code>node_modules</code>.</p>
          <p>A pasta <code>node_modules</code> \xE9 grande e pode ser apagada e baixada de novo a qualquer momento. Por isso ela nunca vai para o Git.</p>
        `
      },
      {
        id: "1-5",
        titulo: "Seu primeiro servidor em 15 linhas",
        resumo: "Um servidor \xE9 um programa que fica esperando pedidos e responde; com Node voc\xEA escreve um em poucas linhas.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um servidor em Node.js, sem bibliotecas, que responde uma lista de chamados em JSON no endere\xE7o /api/chamados, e explique cada linha para quem s\xF3 sabe HTML."',
        conteudo: `
          <h2>Agora voc\xEA est\xE1 na cozinha</h2>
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
    resposta.end('N\xE3o encontrado');
  }
});

servidor.listen(3000, () =&gt; console.log('Rodando em http://localhost:3000'));</code></pre>
          <p>No terminal, dentro da pasta, rode <code>node servidor.js</code> e abra <code>http://localhost:3000/api/chamados</code> no navegador. A lista aparece em <strong>JSON</strong>, o formato de texto que front e back usam para conversar.</p>
          <h3>O que acabou de acontecer</h3>
          <ul>
          <li><code>localhost</code> \xE9 o seu pr\xF3prio computador; <code>3000</code> \xE9 a "porta" onde o servidor atende.</li>
          <li>O servidor olha o endere\xE7o pedido (<code>pedido.url</code>) e decide o que responder.</li>
          <li><code>200</code> e <code>404</code> s\xE3o c\xF3digos de status: "deu certo" e "n\xE3o existe". A aula 2-1 explica todos.</li>
          </ul>
          <p>Isso \xE9 uma API, do tamanho m\xEDnimo. O NestJS e o FastAPI que voc\xEA ver\xE1 depois fazem o mesmo, com organiza\xE7\xE3o para sistemas grandes.</p>
        `
      },
      {
        id: "1-6",
        titulo: "Sua p\xE1gina conversa com o servidor",
        resumo: "Com fetch, a p\xE1gina pede dados ao servidor sem recarregar e monta a tela com a resposta.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva uma p\xE1gina HTML que usa fetch para buscar /api/chamados de um servidor Node, mostra os chamados numa lista e exibe uma mensagem amig\xE1vel se o servidor estiver desligado."',
        conteudo: `
          <h2>O sal\xE3o pede, a cozinha responde</h2>
          <p>Junte as duas pontas. Primeiro, ensine o servidor da aula anterior a entregar a p\xE1gina. Acrescente antes do <code>else</code>:</p>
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
      const chamados = await resposta.json(); // l\xEA o JSON
      lista.innerHTML = '';
      for (const c of chamados) {
        const item = document.createElement('li');
        item.textContent = c.assunto + ' (' + c.status + ')';
        lista.append(item);
      }
    } catch {
      lista.innerHTML = '&lt;li&gt;N\xE3o foi poss\xEDvel falar com o servidor.&lt;/li&gt;';
    }
  }
  carregar();
&lt;/script&gt;</code></pre>
          <h3>As palavras novas</h3>
          <ul>
          <li><strong><code>fetch</code></strong> faz um pedido ao servidor sem recarregar a p\xE1gina.</li>
          <li><strong><code>async</code> / <code>await</code></strong>: o pedido demora; <code>await</code> espera a resposta chegar antes de seguir.</li>
          <li><strong><code>try</code> / <code>catch</code></strong>: se algo falhar no <code>try</code>, o <code>catch</code> mostra uma mensagem em vez de deixar a p\xE1gina quebrada.</li>
          <li>Use <code>textContent</code> para colocar texto vindo do servidor: ele nunca vira HTML, o que evita um ataque chamado XSS.</li>
          </ul>
          <p>Pronto: voc\xEA tem um sistema full-stack de verdade, s\xF3 que pequeno. Falta o banco, a seguran\xE7a e a organiza\xE7\xE3o. \xC9 disso que tratam os pr\xF3ximos m\xF3dulos.</p>
        `
      }
    ]
  },
  {
    id: "2",
    titulo: "Fundamentos da Web",
    descricao: "HTTP, REST, Git, TypeScript e SQL: a base que todas as camadas usam, explicada uma vez.",
    nivel: "base",
    origem: "Fundamentos",
    aulas: [
      {
        id: "2-1",
        titulo: "HTTP: m\xE9todos, status e cabe\xE7alhos",
        resumo: "HTTP \xE9 o idioma da conversa entre navegador e servidor: o m\xE9todo diz o que se quer fazer e o status diz como terminou.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique os m\xE9todos HTTP (GET, POST, PUT, PATCH, DELETE), os grupos de status (2xx a 5xx) e os cabe\xE7alhos mais comuns, com um exemplo de requisi\xE7\xE3o e resposta completas."',
        conteudo: `
          <h2>A conversa entre o navegador e o servidor</h2>
          <p>Toda tela que carrega dados faz uma <strong>requisi\xE7\xE3o HTTP</strong> e recebe uma <strong>resposta</strong>. Entender as duas partes resolve metade das d\xFAvidas de depura\xE7\xE3o.</p>
          <pre><code>POST /api/chamados HTTP/1.1
Content-Type: application/json
Cookie: sessao=...

{"assunto": "Impressora sem toner"}

HTTP/1.1 201 Created
Content-Type: application/json

{"id": 4182, "status": "novo"}</code></pre>
          <h3>Os m\xE9todos dizem a inten\xE7\xE3o</h3>
          <ul>
          <li><code>GET</code> l\xEA, sem mudar nada. <code>POST</code> cria.</li>
          <li><code>PUT</code> substitui inteiro; <code>PATCH</code> muda s\xF3 alguns campos. <code>DELETE</code> remove.</li>
          </ul>
          <h3>O status diz o que aconteceu</h3>
          <ul>
          <li><strong>2xx</strong> deu certo (200 OK, 201 Created, 204 sem conte\xFAdo).</li>
          <li><strong>4xx</strong> o pedido tem problema: 400 dados inv\xE1lidos, 401 sem login, 403 sem permiss\xE3o, 404 n\xE3o existe.</li>
          <li><strong>5xx</strong> o servidor falhou. A\xED o problema \xE9 seu, n\xE3o de quem pediu.</li>
          </ul>
          <p>Abra a aba Rede (Network) do navegador com F12 e veja isso acontecendo em qualquer site.</p>
        `
      },
      {
        id: "2-2",
        titulo: "REST e JSON: desenhando rotas",
        resumo: "REST organiza uma API em endere\xE7os que s\xE3o coisas (como /chamados) e usa o m\xE9todo HTTP para dizer a a\xE7\xE3o.",
        aiTip: 'Pe\xE7a \xE0 IA: "Desenhe as rotas REST de um recurso de chamados (listar com filtro e pagina\xE7\xE3o, ver um, criar, mudar status, comentar) e diga qual m\xE9todo e status cada uma usa."',
        conteudo: `
          <h2>Substantivos na URL, verbos no m\xE9todo</h2>
          <p><strong>REST</strong> \xE9 um estilo de organizar uma API em torno de <strong>recursos</strong>. A URL diz <em>o qu\xEA</em>; o m\xE9todo diz <em>o que fazer</em>:</p>
          <pre><code>GET    /api/chamados?status=aberto&amp;pagina=2   lista, com filtro
GET    /api/chamados/4182                      um chamado
POST   /api/chamados                           cria
PATCH  /api/chamados/4182                      muda campos (ex.: status)
POST   /api/chamados/4182/comentarios          comenta</code></pre>
          <h3>Boas pr\xE1ticas que o mercado espera</h3>
          <ul>
          <li>Plural e min\xFAsculas: <code>/chamados</code>, n\xE3o <code>/getChamado</code>.</li>
          <li>Filtros e pagina\xE7\xE3o na query string, nunca no corpo de um GET.</li>
          <li>Erros com corpo \xFAtil: <code>{"erro": "assunto \xE9 obrigat\xF3rio"}</code>, n\xE3o s\xF3 um 400 seco.</li>
          <li>Listas grandes sempre paginadas. Uma tabela com 50 mil linhas derruba o navegador antes do servidor.</li>
          </ul>
          <p><strong>JSON</strong> \xE9 o formato do corpo: texto simples, com objetos, listas, textos, n\xFAmeros, booleanos e <code>null</code>. Datas viajam como texto no padr\xE3o ISO 8601 (<code>2026-11-30T14:00:00Z</code>).</p>
        `
      },
      {
        id: "2-3",
        titulo: "Git no dia a dia: branch, commit e pull request",
        resumo: "Git tira fotos do seu c\xF3digo a cada passo, para voc\xEA voltar atr\xE1s, trabalhar em paralelo e revisar antes de juntar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Me ensine um fluxo de Git para uma pessoa s\xF3 ou uma equipe pequena: criar branch, fazer commits pequenos com boas mensagens, abrir pull request, revisar e integrar na main."',
        conteudo: `
          <h2>O hist\xF3rico \xE9 documenta\xE7\xE3o</h2>
          <p>Git guarda cada vers\xE3o do projeto. Usado com m\xE9todo, ele responde "quando isso mudou e por qu\xEA?" melhor do que qualquer planilha.</p>
          <pre><code>git switch -c chamados-anexos      # uma branch por assunto
git add -p                          # escolhe o que entra, trecho a trecho
git commit -m "Chamados: aceita anexos de at\xE9 10 MB"
git push -u origin chamados-anexos # e abre o pull request no GitHub</code></pre>
          <h3>H\xE1bitos que fazem diferen\xE7a</h3>
          <ul>
          <li><strong>Commits pequenos</strong>, cada um com uma ideia. Fica f\xE1cil revisar e desfazer.</li>
          <li><strong>Mensagem que explica</strong>: o qu\xEA e, se n\xE3o for \xF3bvio, por qu\xEA.</li>
          <li><strong>Pull request mesmo sozinho:</strong> o CI roda, voc\xEA rel\xEA o diff com calma e o hist\xF3rico ganha contexto.</li>
          <li><strong>main sempre public\xE1vel:</strong> o que est\xE1 l\xE1 pode ir para o ar a qualquer momento.</li>
          </ul>
          <p>Com agentes de IA, isso vale em dobro: fa\xE7a um commit antes de pedir uma mudan\xE7a grande. Se der errado, voc\xEA volta.</p>
        `
      },
      {
        id: "2-4",
        titulo: "TypeScript essencial para os dois lados",
        resumo: "TypeScript \xE9 JavaScript com etiquetas de tipo, que avisam do erro no editor antes de o programa rodar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique os recursos de TypeScript que mais uso no front e na API: interfaces, tipos uni\xE3o, narrowing, gen\xE9ricos simples, unknown em vez de any e o modo strict, com um exemplo de cada."',
        conteudo: `
          <h2>Os tipos pegam o erro antes de rodar</h2>
          <p>TypeScript \xE9 JavaScript com tipos. O mesmo conhecimento serve no Angular e no NestJS, e \xE9 o que a maioria das vagas de full-stack JavaScript pede.</p>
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
          <li><strong>Tipos uni\xE3o</strong> (<code>'novo' | 'resolvido'</code>) em vez de texto livre: o editor avisa do erro de digita\xE7\xE3o.</li>
          <li><strong><code>unknown</code> em vez de <code>any</code></strong> para dados de fora: obriga a conferir antes de usar.</li>
          <li><strong><code>strict: true</code></strong> no <code>tsconfig.json</code>, sempre. Desligar o strict \xE9 desligar o motivo de usar TypeScript.</li>
          </ul>
        `
      },
      {
        id: "2-5",
        titulo: "SQL essencial: consultas, JOIN e \xEDndices",
        resumo: "SQL \xE9 a l\xEDngua para pedir dados a um banco relacional: escolher, filtrar, juntar tabelas e contar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Com as tabelas chamados e setores, escreva consultas SQL para listar chamados abertos por setor, contar por status e encontrar setores sem chamado, explicando JOIN, GROUP BY e quando criar um \xEDndice."',
        conteudo: `
          <h2>A l\xEDngua que todo banco relacional fala</h2>
          <p>ORMs ajudam, mas quem entende SQL l\xEA o que o ORM gera, escreve a migra\xE7\xE3o certa e encontra a consulta lenta. O essencial cabe numa p\xE1gina:</p>
          <pre><code>-- chamados abertos, com o nome do setor
SELECT c.id, c.assunto, s.nome AS setor
FROM chamados c
JOIN setores s ON s.id = c.setor_id
WHERE c.status &lt;&gt; 'resolvido'
ORDER BY c.criado_em DESC
LIMIT 20;

-- quantos por status
SELECT status, count(*) FROM chamados GROUP BY status;</code></pre>
          <h3>Tr\xEAs ideias que evitam problemas</h3>
          <ul>
          <li><strong>Chave estrangeira</strong> (<code>setor_id</code> apontando para <code>setores</code>): o banco impede chamado de setor que n\xE3o existe.</li>
          <li><strong>\xCDndice</strong> nas colunas usadas em <code>WHERE</code>, <code>JOIN</code> e <code>ORDER BY</code> de consultas frequentes. Sem ele, o banco l\xEA a tabela inteira.</li>
          <li><strong>Par\xE2metros, nunca concatena\xE7\xE3o:</strong> <code>WHERE id = $1</code>, e n\xE3o montar o texto com o que o usu\xE1rio digitou. \xC9 a defesa contra inje\xE7\xE3o de SQL.</li>
          </ul>
          <p>Para ver o plano de uma consulta lenta, coloque <code>EXPLAIN ANALYZE</code> na frente dela.</p>
        `
      }
    ]
  },
  {
    id: "3",
    titulo: "O Mapa do Full-stack",
    descricao: "O que acontece entre o clique e o banco, quem fala com quem e como organizar o reposit\xF3rio.",
    nivel: "base",
    origem: "Intranet SEDSODH",
    aulas: [
      {
        id: "3-1",
        titulo: "Do clique ao banco: o caminho de uma requisi\xE7\xE3o",
        resumo: "Um clique passa por navegador, servidor web, API, outros sistemas e banco; saber o caminho ajuda a descobrir onde algo quebrou.",
        aiTip: 'Pe\xE7a \xE0 IA: "Desenhe em texto o caminho de uma requisi\xE7\xE3o numa aplica\xE7\xE3o Angular + NestJS + PostgreSQL atr\xE1s de um Nginx, do clique do usu\xE1rio at\xE9 a linha no banco, e diga onde cada tipo de erro costuma aparecer."',
        conteudo: `
          <h2>Uma viagem em cinco paradas</h2>
          <p>Quando algu\xE9m clica em "Abrir chamado" na intranet, a requisi\xE7\xE3o passa por cinco lugares antes de virar uma linha no banco:</p>
          <ol>
          <li><strong>Navegador:</strong> o Angular monta o pedido e chama <code>/api/chamados</code>.</li>
          <li><strong>Nginx:</strong> entrega os arquivos do front e repassa tudo o que come\xE7a com <code>/api</code> para a API.</li>
          <li><strong>API (NestJS):</strong> confere quem \xE9 a pessoa, se ela pode fazer aquilo e valida os dados.</li>
          <li><strong>Integra\xE7\xF5es:</strong> se for preciso, a API conversa com outros sistemas (o GLPI, no caso dos chamados).</li>
          <li><strong>Banco (PostgreSQL):</strong> grava o que precisa ficar e registra a auditoria.</li>
          </ol>
          <p>Saber esse caminho de cor \xE9 o que separa "deu erro" de "deu 403 na API porque o grupo do AD n\xE3o libera o m\xF3dulo". Cada parada tem seu tipo de falha, e o primeiro passo de qualquer depura\xE7\xE3o \xE9 descobrir em qual delas o problema est\xE1.</p>
          <h3>Onde olhar quando quebra</h3>
          <ul>
          <li>Erro no console do navegador: front ou rede.</li>
          <li>Status 4xx: a API recusou (sess\xE3o, permiss\xE3o, valida\xE7\xE3o).</li>
          <li>Status 5xx: a API ou algo atr\xE1s dela falhou. Hora de ler o log do servidor.</li>
          </ul>
        `
      },
      {
        id: "3-2",
        titulo: "A regra de ouro: o navegador s\xF3 fala com a API",
        resumo: "Tudo o que chega ao navegador pode ser visto por qualquer pessoa, ent\xE3o senhas e acessos a outros sistemas ficam s\xF3 no servidor.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique por que um front-end nunca deve chamar diretamente o banco de dados ou um sistema interno com credencial, e mostre como mover essa chamada para uma rota da API."',
        conteudo: `
          <h2>Credencial n\xE3o mora no navegador</h2>
          <p>A intranet integra o Active Directory, o GLPI, o Zabbix e um servidor de PDF. Nenhum deles \xE9 acessado pelo navegador. A regra escrita na documenta\xE7\xE3o de arquitetura \xE9 curta:</p>
          <blockquote>O navegador s\xF3 fala com a API. GLPI, Zabbix, AD, banco e Stirling nunca s\xE3o expostos; credenciais ficam s\xF3 no servidor.</blockquote>
          <p>Tudo o que vai para o navegador \xE9 p\xFAblico, mesmo "escondido" num arquivo de configura\xE7\xE3o. Se o front tivesse o token do GLPI, qualquer pessoa com o F12 aberto tamb\xE9m teria.</p>
          <h3>O que a API ganha sendo a porteira</h3>
          <ul>
          <li><strong>Seguran\xE7a:</strong> credenciais e endere\xE7os internos ficam fora do alcance do usu\xE1rio.</li>
          <li><strong>Controle:</strong> a API decide quem pode o qu\xEA, e registra na auditoria.</li>
          <li><strong>Troca sem dor:</strong> se o GLPI mudar de vers\xE3o, s\xF3 a API precisa saber.</li>
          </ul>
          <p>Quando a IA sugerir "\xE9 s\xF3 chamar a API do sistema X direto do Angular", desconfie e pergunte onde fica a credencial.</p>
        `
      },
      {
        id: "3-3",
        titulo: "Um reposit\xF3rio, v\xE1rias pe\xE7as: o monorepo",
        resumo: "Guardar a tela, a API e a documenta\xE7\xE3o no mesmo reposit\xF3rio deixa as mudan\xE7as relacionadas andarem juntas.",
        aiTip: 'Pe\xE7a \xE0 IA: "Proponha uma estrutura de monorepo para um sistema com front Angular, API NestJS, scripts de infraestrutura e documenta\xE7\xE3o, explicando o que vai em cada pasta e como evitar depend\xEAncias cruzadas."',
        conteudo: `
          <h2>Tudo junto, cada coisa no seu lugar</h2>
          <p>A intranet vive num reposit\xF3rio s\xF3, dividido assim:</p>
          <pre><code>apps/api      NestJS: auth, not\xEDcias, portal, ferramentas, integra\xE7\xF5es, db
apps/web      Angular: layout, p\xE1ginas, core (sess\xE3o, tema, guards)
infra         docker-compose.yml, backup, .env.example, certificados
docs          arquitetura, roadmap, pedidos \xE0 TI, identidade visual</code></pre>
          <p>A vantagem \xE9 poder mudar o front e a API no mesmo commit: a mudan\xE7a de contrato e o c\xF3digo que a usa andam juntos e s\xE3o revisados juntos.</p>
          <h3>Tr\xEAs cuidados</h3>
          <ul>
          <li>Cada app tem o seu <code>package.json</code>: o front n\xE3o importa c\xF3digo da API, e vice-versa.</li>
          <li><code>infra</code> tem um <code>.env.example</code> versionado; o <code>.env</code> de verdade, com segredos, nunca entra no Git.</li>
          <li><code>docs</code> \xE9 parte do produto. Decis\xE3o sem registro vira discuss\xE3o repetida.</li>
          </ul>
        `
      },
      {
        id: "3-4",
        titulo: "Escolher a pilha pelo problema, n\xE3o pela moda",
        resumo: "N\xE3o existe linguagem melhor em geral; escolhe-se a que resolve aquele problema com menos risco para quem vai manter.",
        aiTip: 'Pe\xE7a \xE0 IA: "Compare NestJS e FastAPI para dois casos: um sistema interno com regras de neg\xF3cio e login corporativo, e uma API de dados que coleta e publica indicadores p\xFAblicos. Recomende um para cada e justifique."',
        conteudo: `
          <h2>Dois projetos, duas pilhas, um crit\xE9rio</h2>
          <p>A intranet usa <strong>TypeScript dos dois lados</strong> (Angular e NestJS). A OPI API usa <strong>Python com FastAPI</strong>. N\xE3o \xE9 contradi\xE7\xE3o: cada escolha veio do problema.</p>
          <ul>
          <li><strong>Intranet:</strong> regras de neg\xF3cio, permiss\xF5es, integra\xE7\xF5es corporativas. Mesmo idioma no front e na API significa tipos compartilhados no racioc\xEDnio e uma pessoa s\xF3 conseguindo manter tudo.</li>
          <li><strong>OPI API:</strong> coletar planilhas e APIs p\xFAblicas, cruzar e publicar indicadores. O ecossistema de dados do Python (pandas, leitores de planilha, clientes de API p\xFAblica) j\xE1 resolve metade do trabalho.</li>
          </ul>
          <h3>Perguntas que decidem</h3>
          <ol>
          <li>Quem vai manter isso daqui a um ano?</li>
          <li>Que biblioteca j\xE1 resolve a parte dif\xEDcil?</li>
          <li>Onde vai rodar, e quanto custa deixar ligado?</li>
          </ol>
          <p>"Qual \xE9 a melhor linguagem?" n\xE3o tem resposta. "Qual resolve este problema com menos risco?" tem.</p>
        `
      }
    ]
  },
  {
    id: "4",
    titulo: "Front-end Angular de Verdade",
    descricao: "Standalone, signals, zoneless e rotas lazy num sistema com muitos m\xF3dulos, sem confundir esconder com proteger.",
    nivel: "intermedi\xE1rio",
    origem: "Intranet SEDSODH",
    aulas: [
      {
        id: "4-1",
        titulo: "Standalone, signals e zoneless no dia a dia",
        resumo: "No Angular atual, os dados da tela ficam em signals, e a tela se atualiza sozinha quando eles mudam.",
        aiTip: 'Pe\xE7a \xE0 IA: "Converta este componente Angular que usa @Input, ngOnInit e subscribe para a forma moderna com input(), signals, computed() e toSignal(), explicando cada troca."',
        conteudo: `
          <h2>O Angular que est\xE1 em produ\xE7\xE3o</h2>
          <p>O front da intranet \xE9 Angular 22: componentes standalone, estado em <strong>signals</strong> e sem zone.js. Na pr\xE1tica, tr\xEAs h\xE1bitos mudam:</p>
          <ul>
          <li><strong>Estado \xE9 signal:</strong> <code>signal()</code> guarda, <code>computed()</code> deriva, <code>effect()</code> s\xF3 para efeitos colaterais (aplicar o tema no <code>&lt;html&gt;</code>, por exemplo).</li>
          <li><strong>Entrada \xE9 <code>input()</code>:</strong> inclusive o <code>:id</code> da rota, com <code>withComponentInputBinding()</code>.</li>
          <li><strong>Observable vira signal na borda:</strong> <code>toSignal()</code> ou <code>httpResource</code>, e o template s\xF3 l\xEA signals.</li>
          </ul>
          <pre><code>readonly id = input.required&lt;string&gt;();
readonly chamado = computed(() =&gt; this.lista().find((c) =&gt; c.id === this.id()));</code></pre>
          <p>Sem zone.js, o Angular s\xF3 redesenha o que depende de um signal que mudou. C\xF3digo que altera vari\xE1vel comum "por fora" deixa de atualizar a tela: \xE9 o sinal de que aquilo precisava ser signal.</p>
        `
      },
      {
        id: "4-2",
        titulo: "Rotas lazy: um bundle por m\xF3dulo",
        resumo: "Cada \xE1rea do sistema vira um arquivo separado, baixado s\xF3 quando algu\xE9m entra nela, e a primeira p\xE1gina abre mais r\xE1pido.",
        aiTip: 'Pe\xE7a \xE0 IA: "Organize as rotas de uma intranet com m\xF3dulos Comunica\xE7\xE3o, Financeiro e TI usando loadComponent e loadChildren, de forma que cada m\xF3dulo seja um arquivo JavaScript separado."',
        conteudo: `
          <h2>Ningu\xE9m baixa o que n\xE3o vai usar</h2>
          <p>A intranet tem m\xF3dulos por \xE1rea: Comunica\xE7\xE3o, TI, Financeiro, NAC. Quem \xE9 da Ascom nunca abre o Financeiro. Com rotas lazy, cada m\xF3dulo vira um arquivo separado, baixado s\xF3 quando algu\xE9m entra nele.</p>
          <pre><code>{
  path: 'comunicacao',
  canActivate: [exigeModulo('comunicacao')],
  loadComponent: () =&gt; import('./paginas/comunicacao').then((m) =&gt; m.Comunicacao),
  title: 'Comunica\xE7\xE3o \xB7 Intranet SEDSODH',
}</code></pre>
          <p>Repare no <code>title</code> em cada rota: o nome da aba muda junto com a p\xE1gina, o que ajuda quem tem dez abas abertas e quem usa leitor de tela.</p>
          <h3>Como conferir</h3>
          <p>Rode <code>ng build</code> e leia a tabela "Lazy chunk files": cada m\xF3dulo deve aparecer como uma linha pr\xF3pria. Se um m\xF3dulo pesado aparecer no "Initial", algum import direto est\xE1 puxando ele para o bundle inicial.</p>
        `
      },
      {
        id: "4-3",
        titulo: "O menu esconde, a API protege",
        resumo: "Esconder um bot\xE3o n\xE3o protege nada: quem garante que s\xF3 a pessoa certa v\xEA o dado \xE9 a API.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um guard funcional do Angular que s\xF3 libera uma rota se a sess\xE3o tiver um m\xF3dulo, e explique por que esse guard sozinho n\xE3o protege os dados."',
        conteudo: `
          <h2>Guard no front \xE9 conforto, n\xE3o seguran\xE7a</h2>
          <p>No Angular, o menu da intranet s\xF3 mostra o que a sess\xE3o permite, e um guard impede que algu\xE9m navegue para um m\xF3dulo que n\xE3o \xE9 seu. Isso \xE9 bom para a experi\xEAncia, mas n\xE3o protege nada: qualquer pessoa pode abrir o console e chamar a API na m\xE3o.</p>
          <blockquote>No Angular o menu s\xF3 mostra o que a sess\xE3o permite, mas quem protege o dado \xE9 a API.</blockquote>
          <p>Por isso a mesma regra existe duas vezes:</p>
          <ul>
          <li><strong>No front:</strong> <code>exigeModulo('financeiro')</code> no <code>canActivate</code>, para n\xE3o mostrar uma tela que vai dar erro.</li>
          <li><strong>Na API:</strong> <code>@RequerModulo('financeiro')</code> no controller, que responde 403 mesmo para quem digitou a URL.</li>
          </ul>
          <p>Teste de bolso: desligue o guard do front e tente acessar o dado. Se ele aparecer, a prote\xE7\xE3o estava no lugar errado.</p>
        `
      },
      {
        id: "4-4",
        titulo: 'Tema e acessibilidade sem "piscar"',
        resumo: "Um script pequeno aplica o tema antes de a p\xE1gina aparecer, sem piscar e sem quebrar as regras de seguran\xE7a.",
        aiTip: 'Pe\xE7a \xE0 IA: "Implemente tema claro/escuro num app Angular que respeita a prefer\xEAncia do sistema, lembra a escolha e n\xE3o pisca na carga, compat\xEDvel com uma Content-Security-Policy que pro\xEDbe script inline."',
        conteudo: `
          <h2>A primeira pintura j\xE1 com o tema certo</h2>
          <p>Se o tema for aplicado pelo Angular, a p\xE1gina aparece clara por um instante antes de escurecer. A solu\xE7\xE3o usada na intranet e nos sites da fam\xEDlia os.eti.br \xE9 um script min\xFAsculo que roda antes de tudo:</p>
          <pre><code>&lt;script src="preferencias.js"&gt;&lt;/script&gt;  &lt;!-- no &lt;head&gt;, antes do Angular --&gt;</code></pre>
          <p>Ele l\xEA o <code>localStorage</code> (ou a prefer\xEAncia do sistema) e p\xF5e <code>data-tema</code> no <code>&lt;html&gt;</code>. Depois, um servi\xE7o com signals assume e mant\xE9m tudo sincronizado.</p>
          <h3>Por que um arquivo e n\xE3o um script inline</h3>
          <p>Com uma CSP <code>script-src 'self'</code>, qualquer <code>&lt;script&gt;</code> escrito dentro do HTML \xE9 bloqueado. Um arquivo do pr\xF3prio site passa. Seguran\xE7a e acessibilidade convivem quando a decis\xE3o \xE9 pensada junto.</p>
          <h3>O pacote m\xEDnimo de acessibilidade</h3>
          <ul>
          <li>Tema claro/escuro, tamanho do texto e alto contraste, lembrados entre visitas.</li>
          <li>"Pular para o conte\xFAdo", foco vis\xEDvel e respeito a "reduzir movimento".</li>
          <li>Na intranet, tamb\xE9m o VLibras oficial, para tradu\xE7\xE3o em Libras.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "5",
    titulo: "API com NestJS",
    descricao: "M\xF3dulos, guards e decorators pr\xF3prios, valida\xE7\xE3o e a API como porteira das integra\xE7\xF5es.",
    nivel: "intermedi\xE1rio",
    origem: "Intranet SEDSODH",
    aulas: [
      {
        id: "5-1",
        titulo: "M\xF3dulos, controllers e servi\xE7os",
        resumo: "No NestJS, cada assunto da API tem um m\xF3dulo, com uma parte que recebe o pedido e outra que aplica as regras.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a divis\xE3o entre m\xF3dulo, controller e servi\xE7o no NestJS usando o exemplo de um m\xF3dulo de not\xEDcias com listar, criar e publicar, e mostre onde fica cada regra."',
        conteudo: `
          <h2>Cada coisa no seu andar</h2>
          <p>A API da intranet \xE9 dividida por assunto: <code>auth</code>, <code>noticias</code>, <code>portal</code>, <code>ferramentas</code>, <code>chamados</code>, <code>integracoes</code>. Dentro de cada um, o padr\xE3o do NestJS:</p>
          <ul>
          <li><strong>Controller:</strong> recebe a requisi\xE7\xE3o HTTP, l\xEA par\xE2metros e devolve a resposta. Fino de prop\xF3sito.</li>
          <li><strong>Servi\xE7o:</strong> a regra de neg\xF3cio (quem pode publicar, o que muda de status).</li>
          <li><strong>M\xF3dulo:</strong> junta os dois e declara do que depende (banco, auditoria).</li>
          </ul>
          <p>Por que tudo pr\xF3prio e n\xE3o um CMS pronto? A documenta\xE7\xE3o responde: "os m\xF3dulos Financeiro e NAC s\xE3o regras de neg\xF3cio, n\xE3o s\xF3 conte\xFAdo". Um CMS resolve p\xE1gina; n\xE3o resolve fluxo de aprova\xE7\xE3o e permiss\xE3o por grupo do AD.</p>
          <h3>Sinal de que algo est\xE1 no lugar errado</h3>
          <p>Controller com <code>if</code> de regra de neg\xF3cio, ou servi\xE7o lendo <code>req.headers</code>. Cada camada fala a sua l\xEDngua.</p>
        `
      },
      {
        id: "5-2",
        titulo: "Guards e decorators que contam a regra",
        resumo: "Uma etiqueta em cima da rota diz quem pode us\xE1-la, e um porteiro \xFAnico confere isso em todos os pedidos.",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie no NestJS um decorator @RequerModulo(nome) com SetMetadata e um guard global que l\xEA esse metadado e responde 403 quando a sess\xE3o n\xE3o tem o m\xF3dulo."',
        conteudo: `
          <h2>A regra escrita em cima da rota</h2>
          <p>Na intranet, quem l\xEA o controller sabe na hora quem pode usar cada rota, porque a regra est\xE1 num decorator:</p>
          <pre><code>export const RequerModulo = (m: Modulo) =&gt; SetMetadata(MODULO, m);
export const Publica = () =&gt; SetMetadata(PUBLICA, true);
export const Leitura = () =&gt; SetMetadata(LEITURA, true);

@RequerModulo('financeiro')
@Controller('financeiro')
export class FinanceiroController { ... }</code></pre>
          <p>Um <strong>guard global</strong> l\xEA esses metadados em toda requisi\xE7\xE3o. A regra padr\xE3o \xE9 a mais segura: <strong>toda rota exige login</strong>, a n\xE3o ser que diga o contr\xE1rio com <code>@Publica()</code> ou <code>@Leitura()</code>.</p>
          <h3>Leitura aberta, mas s\xF3 na rede interna</h3>
          <p>Not\xEDcias, ramais e agenda podem ser lidos sem login, mas o guard s\xF3 aceita isso para IPs de rede privada (10.x, 172.16\u201331.x, 192.168.x). \xC9 defesa para o dia em que algu\xE9m, por engano, publicar a API na internet.</p>
        `
      },
      {
        id: "5-3",
        titulo: "Validar o que entra, sempre",
        resumo: "O formul\xE1rio confere os dados para ajudar quem digita, mas a API confere de novo, porque qualquer um pode cham\xE1-la diretamente.",
        aiTip: 'Pe\xE7a \xE0 IA: "Liste as valida\xE7\xF5es que uma rota de abrir chamado deve fazer no servidor (tipos, tamanhos, campos obrigat\xF3rios, anexos) e mostre como implement\xE1-las no NestJS."',
        conteudo: `
          <h2>O front valida para ajudar; a API valida para garantir</h2>
          <p>O formul\xE1rio reativo do Angular avisa que o campo est\xE1 vazio. \xD3timo para quem usa. Mas a API recebe requisi\xE7\xF5es de qualquer lugar, inclusive de quem nunca abriu o formul\xE1rio. Por isso a valida\xE7\xE3o de verdade mora no servidor:</p>
          <ul>
          <li><strong>Tipo e formato:</strong> converter e conferir (<code>String(corpo?.usuario ?? '')</code> antes de usar).</li>
          <li><strong>Tamanho:</strong> limite para textos e anexos, para ningu\xE9m derrubar o servidor com um arquivo gigante.</li>
          <li><strong>Regra de neg\xF3cio:</strong> o chamado \xE9 do setor da pessoa? O status pode mudar para esse valor?</li>
          </ul>
          <h3>Erros que ensinam</h3>
          <p>Na intranet, o login fora do HTTPS em produ\xE7\xE3o responde <strong>426</strong> com a mensagem "Use o endere\xE7o https:// (a senha n\xE3o pode trafegar sem criptografia)". Um erro com o porqu\xEA economiza um chamado.</p>
        `
      },
      {
        id: "5-4",
        titulo: "A API como porteira das integra\xE7\xF5es",
        resumo: "A API conversa com os outros sistemas por voc\xEA e trata as falhas deles, para que uma queda l\xE1 n\xE3o derrube tudo aqui.",
        aiTip: 'Pe\xE7a \xE0 IA: "Desenhe um m\xF3dulo de integra\xE7\xE3o NestJS para um sistema externo (ex.: GLPI) com timeout, tratamento de erro e cache, de forma que a falha do sistema externo n\xE3o derrube a intranet."',
        conteudo: `
          <h2>Quando o outro sistema cai, a intranet continua</h2>
          <p>A intranet conversa com quatro sistemas: Active Directory (LDAPS), GLPI (API REST), Zabbix (JSON-RPC) e Stirling-PDF (rede interna do Docker). Cada um pode estar fora do ar, lento ou numa vers\xE3o diferente da esperada.</p>
          <h3>Li\xE7\xF5es que vieram do GLPI</h3>
          <ul>
          <li><strong>Confira na interface antes de programar:</strong> as buscas da API foram testadas na pr\xF3pria tela do GLPI. Descobriu-se que o filtro <code>equals</code> em requerente compara o <strong>ID</strong>, n\xE3o o login: a API resolve o ID antes.</li>
          <li><strong>Tenha um plano B:</strong> o painel de invent\xE1rio n\xE3o depende da API do GLPI. Um script extrai s\xF3 as colunas necess\xE1rias do backup do banco e a intranet importa o JSON.</li>
          <li><strong>Isole a falha:</strong> integra\xE7\xE3o com timeout e mensagem clara ("GLPI indispon\xEDvel agora") em vez de um 500 gen\xE9rico.</li>
          </ul>
          <p>Integra\xE7\xE3o boa \xE9 a que voc\xEA consegue desligar sem derrubar o resto.</p>
        `
      }
    ]
  },
  {
    id: "6",
    titulo: "Dados com PostgreSQL",
    descricao: "Modelagem com migra\xE7\xF5es leg\xEDveis, o mesmo Postgres no notebook, auditoria e backup.",
    nivel: "intermedi\xE1rio",
    origem: "Intranet SEDSODH",
    aulas: [
      {
        id: "6-1",
        titulo: "Migra\xE7\xF5es SQL leg\xEDveis com Drizzle",
        resumo: "Mudan\xE7as no banco s\xE3o feitas por arquivos SQL numerados, aplicados uma vez e em ordem, f\xE1ceis de revisar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Compare Drizzle e Prisma para uma API NestJS com PostgreSQL, focando em consultas tipadas, migra\xE7\xF5es em SQL puro e gera\xE7\xE3o de c\xF3digo, e diga quando cada um faz mais sentido."',
        conteudo: `
          <h2>O banco evolui em passos pequenos e revis\xE1veis</h2>
          <p>A intranet usa PostgreSQL com <strong>Drizzle ORM</strong>. O motivo registrado: "consultas tipadas sem gera\xE7\xE3o de c\xF3digo; migra\xE7\xF5es SQL leg\xEDveis".</p>
          <p>As migra\xE7\xF5es s\xE3o arquivos <code>.sql</code> numerados numa pasta, aplicados em ordem e uma \xFAnica vez cada. Uma tabela <code>_migracoes</code> guarda quais j\xE1 rodaram:</p>
          <pre><code>CREATE TABLE IF NOT EXISTS _migracoes (
  nome text PRIMARY KEY,
  aplicada_em timestamptz NOT NULL DEFAULT now()
);</code></pre>
          <h3>Por que SQL leg\xEDvel importa</h3>
          <ul>
          <li>Na revis\xE3o, voc\xEA l\xEA exatamente o que vai acontecer com o banco de produ\xE7\xE3o.</li>
          <li>Migra\xE7\xE3o nunca \xE9 editada depois de aplicada: errou, escreve a pr\xF3xima corrigindo.</li>
          <li>Quando a IA gera uma migra\xE7\xE3o, ela \xE9 curta o bastante para ser conferida linha a linha.</li>
          </ul>
        `
      },
      {
        id: "6-2",
        titulo: "PGlite: o mesmo Postgres no notebook",
        resumo: "PGlite \xE9 um PostgreSQL que roda dentro do Node, \xF3timo para desenvolver sem instalar um banco.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o que \xE9 o PGlite (Postgres em WebAssembly) e mostre como fazer uma API Node usar PostgreSQL em produ\xE7\xE3o e PGlite em desenvolvimento com o mesmo c\xF3digo Drizzle."',
        conteudo: `
          <h2>Desenvolver sem instalar banco nem Docker</h2>
          <p>Instalar PostgreSQL no Windows de uma secretaria nem sempre \xE9 poss\xEDvel. A intranet resolveu assim: se a vari\xE1vel <code>DATABASE_URL</code> estiver vazia, a API sobe com o <strong>PGlite</strong>, um Postgres compilado para WebAssembly que grava num arquivo local.</p>
          <pre><code>if (env.DATABASE_URL) {
  // produ\xE7\xE3o: PostgreSQL de verdade (pool do node-postgres)
} else {
  // desenvolvimento: PGlite em data/pglite, mesmo SQL, mesmo Drizzle
}</code></pre>
          <p>O mesmo SQL e as mesmas consultas rodam nos dois. As migra\xE7\xF5es tamb\xE9m. Quem clona o reposit\xF3rio roda <code>npm start</code> e tem a API funcionando em minutos.</p>
          <h3>O cuidado</h3>
          <p>PGlite \xE9 para desenvolvimento e testes. Em produ\xE7\xE3o, um Postgres de verdade, com backup e monitoramento. O c\xF3digo avisa no log quando est\xE1 usando o PGlite, para ningu\xE9m confundir.</p>
        `
      },
      {
        id: "6-3",
        titulo: "Auditoria: quem, o qu\xEA, quando (nunca o conte\xFAdo)",
        resumo: "O sistema anota quem fez o qu\xEA e quando, mas n\xE3o copia o conte\xFAdo, para n\xE3o guardar dados pessoais sem necessidade.",
        aiTip: 'Pe\xE7a \xE0 IA: "Modele uma tabela de auditoria para um sistema p\xFAblico que atenda \xE0 LGPD: o que registrar, o que nunca registrar e por quanto tempo guardar."',
        conteudo: `
          <h2>Presta\xE7\xE3o de contas sem vazar dado pessoal</h2>
          <p>Num sistema p\xFAblico, algu\xE9m vai perguntar "quem mudou isso?". A intranet registra cada a\xE7\xE3o numa tabela de auditoria: <strong>quem</strong> (login), <strong>o qu\xEA</strong> (a\xE7\xE3o e alvo), <strong>quando</strong> e de qual IP.</p>
          <blockquote>Auditoria registra quem, o qu\xEA e quando: nunca o conte\xFAdo.</blockquote>
          <p>Guardar o conte\xFAdo (o texto do chamado, o PDF enviado) transformaria a auditoria num segundo banco de dados pessoais, com todos os riscos da LGPD e nenhum benef\xEDcio para a presta\xE7\xE3o de contas.</p>
          <h3>Dois detalhes de implementa\xE7\xE3o</h3>
          <ul>
          <li>Falha ao gravar a auditoria <strong>n\xE3o derruba</strong> a requisi\xE7\xE3o, mas fica no log do servidor.</li>
          <li>O uso an\xF4nimo das ferramentas na rede interna tamb\xE9m \xE9 auditado, pelo IP.</li>
          </ul>
        `
      },
      {
        id: "6-4",
        titulo: "Backup que voc\xEA j\xE1 restaurou",
        resumo: "Backup bom \xE9 autom\xE1tico, guardado em outro lugar e testado de verdade com uma restaura\xE7\xE3o.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um roteiro de backup di\xE1rio de PostgreSQL em Docker Compose, com reten\xE7\xE3o de 14 dias, e um procedimento para testar a restaura\xE7\xE3o num banco separado."',
        conteudo: `
          <h2>Backup n\xE3o testado \xE9 s\xF3 uma esperan\xE7a</h2>
          <p>O Docker Compose da intranet tem um servi\xE7o s\xF3 para backup di\xE1rio do banco. Mas o backup s\xF3 vale alguma coisa no dia em que voc\xEA precisa dele, e \xE9 tarde para descobrir que o arquivo estava vazio.</p>
          <h3>Rotina m\xEDnima</h3>
          <ol>
          <li><strong>Di\xE1rio e autom\xE1tico:</strong> <code>pg_dump</code> agendado, com data no nome do arquivo.</li>
          <li><strong>Reten\xE7\xE3o:</strong> apagar os antigos (14 dias, por exemplo) para n\xE3o lotar o disco.</li>
          <li><strong>Fora da m\xE1quina:</strong> uma c\xF3pia em outro lugar. Se o servidor queimar, o backup vai junto.</li>
          <li><strong>Teste de restaura\xE7\xE3o:</strong> uma vez por m\xEAs, restaurar num banco separado e abrir algumas telas.</li>
          </ol>
          <p>Escreva o procedimento de restaura\xE7\xE3o na documenta\xE7\xE3o enquanto est\xE1 calmo. No dia do problema, ningu\xE9m vai lembrar dos par\xE2metros do <code>pg_restore</code>.</p>
        `
      }
    ]
  },
  {
    id: "7",
    titulo: "Login Corporativo",
    descricao: "Active Directory por LDAP, sess\xE3o em cookie httpOnly e permiss\xF5es por papel, m\xF3dulo e escopo.",
    nivel: "intermedi\xE1rio",
    origem: "Intranet SEDSODH",
    aulas: [
      {
        id: "7-1",
        titulo: "LDAP sem guardar senha",
        resumo: "A intranet pergunta ao Active Directory se a senha est\xE1 certa e n\xE3o guarda senha nenhuma.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o fluxo de autentica\xE7\xE3o LDAP com conta de servi\xE7o (bind de servi\xE7o, busca do usu\xE1rio, bind com a senha do usu\xE1rio) e por que o sistema nunca precisa guardar a senha de ningu\xE9m."',
        conteudo: `
          <h2>Quem confere a senha \xE9 o AD, n\xE3o a intranet</h2>
          <p>A intranet n\xE3o tem tabela de senhas. O login acontece em tr\xEAs passos contra o Active Directory, sempre por LDAPS (LDAP com TLS):</p>
          <ol>
          <li><strong>Bind de servi\xE7o:</strong> a API entra no AD com uma conta t\xE9cnica, s\xF3 de leitura.</li>
          <li><strong>Busca:</strong> encontra o usu\xE1rio pelo login e l\xEA nome, e-mail e grupos.</li>
          <li><strong>Bind do usu\xE1rio:</strong> tenta entrar no AD com o login e a senha digitados. Se o AD aceitar, a senha est\xE1 certa.</li>
          </ol>
          <p>A senha passa pela API, vai para o AD e \xE9 descartada. N\xE3o fica em banco, log nem mem\xF3ria depois da requisi\xE7\xE3o.</p>
          <h3>O que isso resolve</h3>
          <ul>
          <li>A pessoa usa a mesma senha do Windows, e trocar a senha no AD j\xE1 vale na intranet.</li>
          <li>Desligou a conta no AD? O acesso \xE0 intranet acaba junto.</li>
          <li>Vazamento do banco da intranet n\xE3o exp\xF5e senha nenhuma.</li>
          </ul>
        `
      },
      {
        id: "7-2",
        titulo: "JWT em cookie httpOnly",
        resumo: "Depois do login, a sess\xE3o fica num cookie que o JavaScript da p\xE1gina n\xE3o consegue ler, o que dificulta o roubo.",
        aiTip: 'Pe\xE7a \xE0 IA: "Compare guardar um JWT no localStorage e num cookie httpOnly, SameSite=Strict e Secure, explicando os riscos de XSS e CSRF em cada caso."',
        conteudo: `
          <h2>O token que o JavaScript n\xE3o consegue ler</h2>
          <p>Depois do login, a API gera um JWT e o entrega num <strong>cookie</strong> com tr\xEAs atributos:</p>
          <ul>
          <li><code>httpOnly</code>: nenhum JavaScript da p\xE1gina l\xEA o cookie. Um script malicioso injetado n\xE3o rouba a sess\xE3o.</li>
          <li><code>SameSite=Strict</code>: o navegador s\xF3 envia o cookie em requisi\xE7\xF5es do pr\xF3prio site, o que fecha a porta para CSRF.</li>
          <li><code>Secure</code>: s\xF3 trafega por HTTPS.</li>
          </ul>
          <p>Guardar o token no <code>localStorage</code> \xE9 mais simples, mas qualquer script que rodar na p\xE1gina consegue l\xEA-lo. Num sistema com dados de servidores p\xFAblicos, essa troca n\xE3o compensa.</p>
          <h3>E o front, como sabe quem est\xE1 logado?</h3>
          <p>Pergunta \xE0 API (<code>GET /api/auth/sessao</code>) ao abrir. A resposta traz nome, papel e m\xF3dulos, sem o token. O Angular guarda isso num signal e monta o menu.</p>
        `
      },
      {
        id: "7-3",
        titulo: "Papel, m\xF3dulos e escopo",
        resumo: "As permiss\xF5es respondem tr\xEAs perguntas: o que a pessoa faz, quais \xE1reas v\xEA e sobre quais dados pode agir.",
        aiTip: 'Pe\xE7a \xE0 IA: "Modele permiss\xF5es para um sistema interno com tr\xEAs dimens\xF5es: papel (admin, gestor, colaborador), m\xF3dulos liberados e escopo (s\xF3 o pr\xF3prio setor ou todos). Mostre a tabela e a checagem no guard."',
        conteudo: `
          <h2>Tr\xEAs perguntas antes de liberar</h2>
          <p>"Pode ou n\xE3o pode" \xE9 pouco para uma secretaria inteira. A intranet responde tr\xEAs perguntas:</p>
          <ul>
          <li><strong>Papel:</strong> o que a pessoa faz no sistema (administra, publica, s\xF3 usa).</li>
          <li><strong>M\xF3dulos:</strong> quais \xE1reas ela enxerga (Comunica\xE7\xE3o, TI, Financeiro...).</li>
          <li><strong>Escopo:</strong> sobre quais dados ela age (o pr\xF3prio setor ou todos).</li>
          </ul>
          <p>Uma pessoa da Ascom pode ser <em>gestora</em> no m\xF3dulo Comunica\xE7\xE3o e ver s\xF3 o pr\xF3prio setor nos chamados. A combina\xE7\xE3o cobre casos reais sem criar um papel novo para cada exce\xE7\xE3o.</p>
          <h3>De onde vem cada coisa</h3>
          <p>Papel e m\xF3dulos v\xEAm dos <strong>grupos do AD</strong>, mapeados numa tela de administra\xE7\xE3o. Quem entra num grupo novo no AD ganha o acesso no pr\xF3ximo login, sem ningu\xE9m mexer na intranet.</p>
        `
      },
      {
        id: "7-4",
        titulo: "A tela de administra\xE7\xE3o que se protege",
        resumo: "A tela de permiss\xF5es tem travas para ningu\xE9m tirar o pr\xF3prio acesso de administrador por engano.",
        aiTip: 'Pe\xE7a \xE0 IA: "Liste as travas de seguran\xE7a que uma tela de administra\xE7\xE3o de permiss\xF5es precisa ter para evitar que um administrador se bloqueie ou deixe o sistema sem nenhum administrador."',
        conteudo: `
          <h2>O erro mais f\xE1cil de cometer \xE9 tirar o pr\xF3prio acesso</h2>
          <p>Na tela que mapeia grupos do AD para pap\xE9is e m\xF3dulos, um clique errado pode deixar o sistema sem administrador. Por isso a API recusa duas opera\xE7\xF5es:</p>
          <ul>
          <li>Remover o papel de administrador do grupo ao qual <strong>voc\xEA mesmo</strong> pertence.</li>
          <li>Deixar o sistema sem nenhum grupo administrador.</li>
          </ul>
          <p>A recusa vem com explica\xE7\xE3o: "esta mudan\xE7a removeria o seu pr\xF3prio acesso de administrador". De novo, a regra mora na API; a tela s\xF3 avisa antes.</p>
          <h3>Outras travas que valem a pena</h3>
          <ul>
          <li>Toda mudan\xE7a de permiss\xE3o vai para a auditoria (quem mudou, o qu\xEA, quando).</li>
          <li>Uma conta de emerg\xEAncia documentada, guardada fora do sistema, para o dia em que tudo der errado.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "8",
    titulo: "API de Dados com Python",
    descricao: "FastAPI, coletores que n\xE3o quebram quando a fonte muda, snapshots imut\xE1veis e testes de contrato.",
    nivel: "intermedi\xE1rio",
    origem: "OPI-RJ e OPI API",
    aulas: [
      {
        id: "8-1",
        titulo: "FastAPI e Pydantic: o contrato vira c\xF3digo",
        resumo: "FastAPI \xE9 uma forma de fazer APIs em Python em que o modelo dos dados j\xE1 valida e documenta tudo.",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um modelo Pydantic para um indicador p\xFAblico (munic\xEDpio, ano, valor, fonte) e uma rota FastAPI que o devolve, mostrando como a documenta\xE7\xE3o OpenAPI \xE9 gerada automaticamente."',
        conteudo: `
          <h2>O Observat\xF3rio e a sua API</h2>
          <p>O OPI-RJ (Observat\xF3rio da Pessoa Idosa do Rio de Janeiro) mostra indicadores dos 92 munic\xEDpios do estado. Por tr\xE1s do portal, a <strong>OPI API</strong>, em Python com FastAPI, coleta, cruza e publica os dados.</p>
          <p>No FastAPI, o modelo Pydantic \xE9 ao mesmo tempo valida\xE7\xE3o, tipagem e documenta\xE7\xE3o:</p>
          <pre><code>class Indicador(BaseModel):
    model_config = ConfigDict(extra="allow")
    municipio: str
    ano: int
    valor: float | None
    fonte: str</code></pre>
          <p>A rota que devolve <code>Indicador</code> ganha valida\xE7\xE3o da resposta e uma p\xE1gina <code>/docs</code> gerada sozinha.</p>
          <h3>Por que <code>extra="allow"</code></h3>
          <p>Fontes p\xFAblicas acrescentam colunas sem avisar. Com <code>extra="allow"</code>, um campo novo passa adiante em vez de derrubar a coleta. O contrato garante o m\xEDnimo; o resto n\xE3o quebra nada.</p>
        `
      },
      {
        id: "8-2",
        titulo: "Coletores com cache e plano B",
        resumo: "Quando uma fonte p\xFAblica cai, o coletor usa o \xFAltimo dado bom e avisa a data dele.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um coletor Python que baixa dados de uma API p\xFAblica com timeout e novas tentativas, guarda o \xFAltimo resultado bom e usa esse resultado quando a fonte estiver fora do ar, registrando o aviso."',
        conteudo: `
          <h2>A fonte vai cair. A pergunta \xE9 o que voc\xEA faz</h2>
          <p>A OPI API depende de portais p\xFAblicos que saem do ar, mudam de endere\xE7o ou ficam lentos em fim de m\xEAs. Cada coletor segue o mesmo roteiro:</p>
          <ol>
          <li>Tenta buscar com timeout e algumas novas tentativas.</li>
          <li>Deu certo? Valida e guarda como <strong>\xFAltimo resultado bom</strong>.</li>
          <li>Falhou? Usa o \xFAltimo resultado bom e <strong>registra o aviso</strong> com a data do dado.</li>
          </ol>
          <p>Assim, a queda de uma fonte deixa um indicador desatualizado (e marcado como tal), em vez de deixar o painel inteiro em branco.</p>
          <h3>Honestidade com quem l\xEA</h3>
          <p>Dado de plano B precisa dizer que \xE9 plano B. O portal mostra a data de refer\xEAncia de cada indicador, e a API exp\xF5e quais fontes falharam na \xFAltima coleta.</p>
        `
      },
      {
        id: "8-3",
        titulo: "Snapshots imut\xE1veis e versionados",
        resumo: "Cada coleta gera uma c\xF3pia completa e datada dos dados, que nunca \xE9 alterada depois.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o padr\xE3o de snapshots imut\xE1veis para dados publicados (cada coleta gera uma vers\xE3o nova e nunca sobrescreve a anterior) e como servir sempre a vers\xE3o mais recente."',
        conteudo: `
          <h2>Dado publicado n\xE3o se reescreve</h2>
          <p>Cada coleta da OPI API gera um <strong>snapshot</strong>: um retrato completo dos dados naquele momento, salvo com data. O snapshot de ontem nunca \xE9 alterado; a coleta de hoje gera outro.</p>
          <h3>O que isso garante</h3>
          <ul>
          <li><strong>Reprodutibilidade:</strong> um relat\xF3rio citando os dados de mar\xE7o pode ser conferido depois, porque mar\xE7o continua l\xE1.</li>
          <li><strong>Desfazer f\xE1cil:</strong> a coleta de hoje veio estranha? Aponte de volta para o snapshot anterior.</li>
          <li><strong>Compara\xE7\xE3o:</strong> diferen\xE7as entre snapshots mostram o que a fonte mudou, inclusive mudan\xE7as silenciosas.</li>
          </ul>
          <p>A publica\xE7\xE3o \xE9 <strong>at\xF4mica</strong>: o snapshot novo \xE9 escrito por inteiro e s\xF3 ent\xE3o vira o "atual". Ningu\xE9m nunca l\xEA um arquivo pela metade.</p>
        `
      },
      {
        id: "8-4",
        titulo: "Testes de contrato e monitor de lacunas",
        resumo: "Testes de contrato conferem se a API continua entregando os dados no formato que as telas esperam.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva testes de contrato em pytest que conferem a forma da resposta de uma API de indicadores (campos, tipos, 92 munic\xEDpios) usando dados de exemplo versionados, sem depender da internet."',
        conteudo: `
          <h2>Testar a forma, n\xE3o s\xF3 o c\xF3digo</h2>
          <p>O portal do OPI-RJ depende do formato que a API devolve. Se um campo some ou muda de tipo, o mapa quebra. Os <strong>testes de contrato</strong> conferem exatamente isso:</p>
          <ul>
          <li>Cada rota devolve os campos esperados, com os tipos esperados.</li>
          <li>Os 92 munic\xEDpios est\xE3o presentes, com o c\xF3digo do IBGE certo.</li>
          <li>Os testes rodam sobre uma <strong>semente versionada</strong> (dados de exemplo no reposit\xF3rio), sem internet e sempre com o mesmo resultado.</li>
          </ul>
          <h3>O monitor de lacunas</h3>
          <p>Teste verde n\xE3o garante dado completo. Um relat\xF3rio separado lista as lacunas: munic\xEDpios sem valor, anos faltando, indicadores com dado muito antigo. \xC9 o que transforma "a API est\xE1 no ar" em "a API est\xE1 dizendo a verdade".</p>
          <p>Este site usa a mesma ideia: um teste confere o contrato do conte\xFAdo de todas as aulas.</p>
        `
      }
    ]
  },
  {
    id: "9",
    titulo: "Automa\xE7\xE3o e Entrega",
    descricao: "GitHub Actions agendado, CI que impede o erro de chegar, Docker Compose e o que a Vercel ensinou.",
    nivel: "intermedi\xE1rio",
    origem: "OPI API e sites os.eti.br",
    aulas: [
      {
        id: "9-1",
        titulo: "GitHub Actions como agendador",
        resumo: "O GitHub Actions roda tarefas em hor\xE1rios marcados, como coletar dados toda segunda, sem voc\xEA manter um servidor.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um workflow do GitHub Actions que roda um coletor Python toda segunda-feira, faz commit dos dados novos s\xF3 se algo mudou e n\xE3o falha a execu\xE7\xE3o inteira quando uma fonte est\xE1 fora do ar."',
        conteudo: `
          <h2>Um servidor de tarefas que voc\xEA n\xE3o precisa manter</h2>
          <p>As coletas da OPI API n\xE3o rodam num servidor pr\xF3prio: rodam no <strong>GitHub Actions</strong>, com agendamento:</p>
          <pre><code>on:
  schedule:
    - cron: '0 6 * * 1'   # toda segunda, 06:00 UTC
  workflow_dispatch:      # e um bot\xE3o para rodar na m\xE3o</code></pre>
          <h3>Tr\xEAs detalhes que fazem a diferen\xE7a</h3>
          <ul>
          <li><strong><code>continue-on-error</code> por fonte:</strong> uma fonte fora do ar n\xE3o impede as outras de atualizarem.</li>
          <li><strong>Commit s\xF3 se mudou:</strong> nada de hist\xF3rico cheio de commits vazios.</li>
          <li><strong>Frequ\xEAncia por fonte:</strong> dados semanais toda semana, dados anuais uma vez por m\xEAs. Ningu\xE9m precisa bater num portal p\xFAblico todo dia.</li>
          </ul>
          <p>O hist\xF3rico do Git vira, de brinde, o registro de quando cada dado mudou.</p>
        `
      },
      {
        id: "9-2",
        titulo: "CI: o erro para antes de chegar",
        resumo: "A cada envio de c\xF3digo, um rob\xF4 compila e testa tudo; se algo quebrar, ele avisa antes de ir para o ar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Monte um workflow de CI para um projeto Angular que roda build, testes e uma checagem de arquivo gerado (falha se algu\xE9m esqueceu de regenerar), e explique a ordem dos passos."',
        conteudo: `
          <h2>Cada push passa pela mesma peneira</h2>
          <p>Todos os sites da fam\xEDlia os.eti.br rodam o mesmo CI a cada push: instalar com <code>npm ci</code>, build de produ\xE7\xE3o, testes. Se algo falha, o GitHub marca o commit em vermelho antes de algu\xE9m perceber no site.</p>
          <h3>Conferir o que \xE9 gerado</h3>
          <p>Alguns arquivos s\xE3o gerados por script (o middleware da Vercel, por exemplo). O CI regenera e compara:</p>
          <pre><code>- run: npm run middleware -- --conferir</code></pre>
          <p>Se algu\xE9m mudou a fonte e esqueceu de regenerar, o CI falha com a mensagem de como corrigir.</p>
          <h3>E uma checagem semanal</h3>
          <p>Links externos quebram sozinhos, sem ningu\xE9m mexer no c\xF3digo. Um workflow semanal confere todos e abre o alerta. O problema aparece numa segunda-feira calma, e n\xE3o na reclama\xE7\xE3o de um leitor.</p>
        `
      },
      {
        id: "9-3",
        titulo: "Docker Compose para o sistema inteiro",
        resumo: "O Docker Compose descreve todas as pe\xE7as do sistema num arquivo e liga tudo com um comando.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um docker-compose.yml para Nginx, API Node, PostgreSQL e um servi\xE7o de backup di\xE1rio, com rede interna, volumes persistentes e s\xF3 o Nginx exposto para fora."',
        conteudo: `
          <h2>Um comando sobe tudo, do mesmo jeito em qualquer m\xE1quina</h2>
          <p>A intranet roda em produ\xE7\xE3o com Docker Compose. O arquivo descreve cada pe\xE7a:</p>
          <ul>
          <li><strong>nginx:</strong> a \xFAnica porta aberta para a rede; entrega o front e repassa <code>/api</code>.</li>
          <li><strong>api:</strong> o NestJS, que s\xF3 o Nginx enxerga.</li>
          <li><strong>db:</strong> o PostgreSQL, com volume persistente.</li>
          <li><strong>backup:</strong> o <code>pg_dump</code> di\xE1rio.</li>
          <li><strong>pdf:</strong> o servi\xE7o de PDF, s\xF3 na rede interna do Docker.</li>
          </ul>
          <p>Os arquivos que a pessoa envia para as ferramentas de PDF v\xE3o do navegador para a API e da API para o servi\xE7o de PDF, sem sair da rede. Nenhum servi\xE7o externo recebe documento da secretaria.</p>
          <h3>Segredos fora do arquivo</h3>
          <p>O compose l\xEA vari\xE1veis de um <code>.env</code> que nunca entra no Git. No reposit\xF3rio fica s\xF3 o <code>.env.example</code>, com os nomes e nenhum valor real.</p>
        `
      },
      {
        id: "9-4",
        titulo: "Deploy na Vercel: CSP e middleware",
        resumo: "Duas li\xE7\xF5es de publica\xE7\xE3o: a regra de seguran\xE7a bloqueava o pr\xF3prio Angular, e um arquivo do middleware precisava ir empacotado.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva uma Content-Security-Policy para um app Angular publicado na Vercel que pro\xEDbe script inline, e explique por que o Angular precisa de inlineCritical: false para funcionar com ela."',
        conteudo: `
          <h2>Duas li\xE7\xF5es que custaram um site fora do ar</h2>
          <p>Os sites est\xE1ticos da fam\xEDlia (este inclu\xEDdo) ficam na Vercel, com uma CSP r\xEDgida no <code>vercel.json</code>. Duas coisas aprendidas na pr\xE1tica:</p>
          <h3>1. A CSP bloqueia o pr\xF3prio Angular</h3>
          <p>O build de produ\xE7\xE3o do Angular coloca um pequeno script inline para carregar o CSS cr\xEDtico. Com <code>script-src 'self'</code>, ele \xE9 bloqueado e o estilo some. A corre\xE7\xE3o \xE9 desligar esse recurso no <code>angular.json</code>:</p>
          <pre><code>"optimization": { "styles": { "minify": true, "inlineCritical": false } }</code></pre>
          <h3>2. O middleware precisa ir num arquivo s\xF3</h3>
          <p>Um <code>middleware.ts</code> que importava outro arquivo funcionou no teste local e derrubou a produ\xE7\xE3o com erro 500: na Vercel, aquele import n\xE3o foi empacotado. Desde ent\xE3o, o middleware \xE9 gerado por script (esbuild) num \xFAnico arquivo, e o CI confere se est\xE1 em dia.</p>
          <p>A regra que ficou: depois de publicar, abra o site de verdade e confira o console. "O build passou" n\xE3o \xE9 "o site funciona".</p>
        `
      }
    ]
  },
  {
    id: "10",
    titulo: "Resili\xEAncia e Produto",
    descricao: "Lidar com servidor que dorme, interface guiada por dados, avalia\xE7\xE3o honesta e documenta\xE7\xE3o para quem vem depois.",
    nivel: "intermedi\xE1rio",
    origem: "OPI-RJ, intranet e este site",
    aulas: [
      {
        id: "10-1",
        titulo: "Quando o servidor dorme: cold start",
        resumo: "Servidores gratuitos dormem; a tela tenta de novo com calma, mostra o \xFAltimo dado guardado e explica a espera.",
        aiTip: 'Pe\xE7a \xE0 IA: "Implemente no front-end uma chamada a uma API que pode estar acordando (cold start de at\xE9 50 segundos), com novas tentativas espa\xE7adas, mensagem de espera para o usu\xE1rio e uso do \xFAltimo resultado guardado."',
        conteudo: `
          <h2>A primeira visita do dia demora</h2>
          <p>A OPI API roda num plano gratuito que <strong>desliga o servidor</strong> depois de um tempo sem uso. A primeira requisi\xE7\xE3o do dia acorda o servidor e pode levar quase um minuto.</p>
          <h3>O que o portal faz enquanto isso</h3>
          <ul>
          <li><strong>Novas tentativas espa\xE7adas:</strong> espera 1,5 s, depois 3 s, depois 4,5 s (<code>1500 * (i + 1)</code>), em vez de desistir na primeira falha.</li>
          <li><strong>Mostra o que j\xE1 tem:</strong> o \xFAltimo resultado bom fica guardado no navegador e aparece na hora, marcado como "atualizando".</li>
          <li><strong>Explica a espera:</strong> "O servidor est\xE1 acordando, isso leva alguns segundos" \xE9 melhor do que um spinner eterno.</li>
          </ul>
          <p>Plano gratuito n\xE3o \xE9 desculpa para experi\xEAncia ruim. \xC9 uma restri\xE7\xE3o de projeto, como qualquer outra.</p>
        `
      },
      {
        id: "10-2",
        titulo: "Interface guiada por dados",
        resumo: "Em vez de uma tela para cada coisa, uma lista de dados e um componente que monta as telas a partir dela.",
        aiTip: 'Pe\xE7a \xE0 IA: "Transforme esta lista de cards escrita \xE0 m\xE3o no template Angular numa lista de dados tipada com @for, de forma que adicionar um item novo seja s\xF3 acrescentar um objeto no array."',
        conteudo: `
          <h2>Acrescentar uma linha, n\xE3o uma tela</h2>
          <p>As 17 ferramentas de PDF e imagem da intranet n\xE3o t\xEAm 17 telas. T\xEAm uma lista de dados (nome, descri\xE7\xE3o, campos, rota da API) e um componente que monta o formul\xE1rio a partir dela. Ferramenta nova \xE9 um objeto novo na lista.</p>
          <p>O mesmo vale para este site: as aulas, a pilha e as decis\xF5es est\xE3o em arquivos de dados puros. O Angular mostra; o middleware usa os mesmos dados para as pr\xE9vias e o sitemap; o teste confere o contrato.</p>
          <h3>Os ganhos</h3>
          <ul>
          <li>Uma \xFAnica fonte de verdade para o site, o middleware e os testes.</li>
          <li>Revis\xE3o mais f\xE1cil: mudan\xE7a de conte\xFAdo \xE9 mudan\xE7a de dado, n\xE3o de template.</li>
          <li>A IA erra menos quando o padr\xE3o est\xE1 expl\xEDcito no arquivo de dados.</li>
          </ul>
        `
      },
      {
        id: "10-3",
        titulo: "Avaliar com honestidade",
        resumo: "Escrever o que ainda est\xE1 fr\xE1gil \xE9 parte do trabalho, e a IA ajuda quando voc\xEA pede franqueza.",
        aiTip: 'Pe\xE7a \xE0 IA: "Fa\xE7a uma avalia\xE7\xE3o honesta deste projeto: o que est\xE1 bom, o que \xE9 fr\xE1gil, o que est\xE1 faltando e o que voc\xEA faria primeiro. N\xE3o suavize."',
        conteudo: `
          <h2>Documentar o que ainda n\xE3o est\xE1 bom</h2>
          <p>A documenta\xE7\xE3o da intranet tem um roadmap com o que est\xE1 pronto, o que depende da TI e o que ainda \xE9 fr\xE1gil. Os pedidos \xE0 equipe de infraestrutura t\xEAm um arquivo pr\xF3prio, com o porqu\xEA de cada um.</p>
          <h3>Perguntas de uma avalia\xE7\xE3o honesta</h3>
          <ul>
          <li>O que acontece se a pessoa que fez sair de f\xE9rias?</li>
          <li>Qual parte depende de um servi\xE7o que pode mudar sem aviso?</li>
          <li>O que foi testado em produ\xE7\xE3o e o que s\xF3 funcionou no notebook?</li>
          <li>O que um usu\xE1rio com leitor de tela consegue fazer?</li>
          </ul>
          <p>A IA ajuda muito aqui, desde que voc\xEA pe\xE7a franqueza. "Est\xE1 bom?" recebe elogio; "o que voc\xEA faria primeiro e por qu\xEA?" recebe trabalho.</p>
        `
      },
      {
        id: "10-4",
        titulo: "Documentar para a pr\xF3xima sess\xE3o",
        resumo: "Um arquivo curto com comandos, regras e li\xE7\xF5es ajuda a pr\xF3xima pessoa, ou a pr\xF3xima IA, a continuar o projeto.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um arquivo de instru\xE7\xF5es para agentes de IA (CLAUDE.md) deste projeto com: o que ele \xE9, comandos, onde ficam as coisas, regras de c\xF3digo e o que nunca fazer. M\xE1ximo de 40 linhas."',
        conteudo: `
          <h2>Quem vem depois pode ser voc\xEA, ou uma IA</h2>
          <p>Todo projeto desta fam\xEDlia tem um <code>.claude/CLAUDE.md</code> curto: o que o projeto \xE9, os comandos, onde ficam as coisas e as regras que n\xE3o podem ser quebradas. Um agente de IA l\xEA esse arquivo antes de come\xE7ar, e uma pessoa nova tamb\xE9m ganha tempo com ele.</p>
          <h3>O que entra</h3>
          <ul>
          <li>Comandos para rodar, testar e publicar.</li>
          <li>Onde ficam dados, estilos e configura\xE7\xF5es.</li>
          <li>Regras do projeto (acessibilidade, CSP, padr\xF5es do Angular).</li>
          <li>Li\xE7\xF5es aprendidas: "o middleware \xE9 gerado, nunca edite \xE0 m\xE3o".</li>
          </ul>
          <h3>O que fica de fora</h3>
          <p>Segredos, endere\xE7os internos e qualquer coisa que n\xE3o possa ser p\xFAblica. A documenta\xE7\xE3o de um reposit\xF3rio aberto \xE9 t\xE3o p\xFAblica quanto o site.</p>
        `
      }
    ]
  },
  {
    id: "11",
    titulo: "Mercado: Qualidade e Opera\xE7\xE3o",
    descricao: "O que as vagas pedem al\xE9m do c\xF3digo: tipos de ponta a ponta, testes no navegador, observabilidade e seguran\xE7a.",
    nivel: "avan\xE7ado",
    origem: "Tend\xEAncia de mercado",
    aulas: [
      {
        id: "11-1",
        titulo: "Tipos de ponta a ponta com OpenAPI",
        resumo: "A API descreve o pr\xF3prio formato num documento padr\xE3o, e a tela gera os tipos a partir dele para n\xE3o quebrar em sil\xEAncio.",
        aiTip: 'Pe\xE7a \xE0 IA: "Mostre como gerar automaticamente os tipos TypeScript de um front Angular a partir do OpenAPI de uma API (NestJS ou FastAPI), e como o CI pode falhar quando o contrato muda sem o front acompanhar."',
        conteudo: `
          <h2>O front quebra quando a API muda em sil\xEAncio</h2>
          <p>Um campo renomeado na API e o front s\xF3 descobre em produ\xE7\xE3o. A resposta que o mercado adotou \xE9 tratar o contrato como fonte \xFAnica: a API publica um documento <strong>OpenAPI</strong> e o front <strong>gera os tipos</strong> a partir dele.</p>
          <ul>
          <li><strong>FastAPI</strong> gera o OpenAPI sozinho, a partir dos modelos Pydantic.</li>
          <li><strong>NestJS</strong> gera com o pacote <code>@nestjs/swagger</code>, a partir dos DTOs.</li>
          <li>No front, ferramentas como <code>openapi-typescript</code> transformam o documento em tipos.</li>
          </ul>
          <pre><code>npx openapi-typescript http://localhost:3000/api-json -o src/app/api.d.ts</code></pre>
          <h3>Onde isso encaixa no fluxo</h3>
          <p>Gere os tipos no CI e compare com os do reposit\xF3rio, como este site faz com o middleware. Se a API mudou e o front n\xE3o acompanhou, o build falha antes do deploy. Em times que usam TypeScript dos dois lados, alternativas como tRPC compartilham os tipos direto, sem documento intermedi\xE1rio.</p>
        `
      },
      {
        id: "11-2",
        titulo: "Testes de ponta a ponta com Playwright",
        resumo: "Playwright abre um navegador de verdade e testa o caminho que a pessoa faz, clicando e digitando.",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um teste Playwright que faz login, abre um formul\xE1rio, envia e confere a mensagem de sucesso, usando seletores por papel e r\xF3tulo (getByRole, getByLabel) em vez de classes CSS."',
        conteudo: `
          <h2>Testar como a pessoa usa</h2>
          <p>Teste de unidade confere uma fun\xE7\xE3o. Teste de ponta a ponta (E2E) abre um navegador de verdade e faz o caminho completo: clicar, digitar, esperar a API, conferir a tela. O <strong>Playwright</strong> virou o padr\xE3o do mercado para isso.</p>
          <pre><code>test('abre um chamado', async ({ page }) =&gt; {
  await page.goto('/chamados/novo');
  await page.getByLabel('Assunto').fill('Impressora sem toner');
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.getByRole('status')).toHaveText(/chamado aberto/i);
});</code></pre>
          <h3>Seletor acess\xEDvel \xE9 seletor est\xE1vel</h3>
          <p><code>getByRole</code> e <code>getByLabel</code> encontram elementos como um leitor de tela encontraria. Se o teste n\xE3o acha o bot\xE3o pelo nome, talvez quem usa leitor de tela tamb\xE9m n\xE3o ache. Teste e acessibilidade melhoram juntos.</p>
          <h3>Quanto testar</h3>
          <p>Poucos testes E2E, nos caminhos que n\xE3o podem quebrar (login, o fluxo principal, pagamento). O resto fica com testes de unidade e de contrato, que s\xE3o mais r\xE1pidos.</p>
        `
      },
      {
        id: "11-3",
        titulo: "Observabilidade: logs, m\xE9tricas e rastros",
        resumo: "Logs, m\xE9tricas e rastros mostram o que est\xE1 acontecendo no sistema sem precisar esperar algu\xE9m reclamar.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a diferen\xE7a entre logs, m\xE9tricas e rastros (traces), e mostre como instrumentar uma API Node com OpenTelemetry para ver quanto tempo cada requisi\xE7\xE3o passa no banco e em servi\xE7os externos."',
        conteudo: `
          <h2>Saber o que est\xE1 acontecendo sem perguntar ao usu\xE1rio</h2>
          <p>"Est\xE1 lento" \xE9 uma reclama\xE7\xE3o; "a consulta ao GLPI est\xE1 levando 4 segundos desde ontem" \xE9 um diagn\xF3stico. A diferen\xE7a \xE9 <strong>observabilidade</strong>, que se apoia em tr\xEAs sinais:</p>
          <ul>
          <li><strong>Logs:</strong> o que aconteceu, evento por evento. Melhor em formato estruturado (JSON), com um id da requisi\xE7\xE3o.</li>
          <li><strong>M\xE9tricas:</strong> n\xFAmeros ao longo do tempo (requisi\xE7\xF5es por minuto, taxa de erro, tempo de resposta).</li>
          <li><strong>Rastros:</strong> o caminho de uma requisi\xE7\xE3o pelas camadas, com o tempo de cada uma. A figura da p\xE1gina inicial deste site \xE9 um rastro.</li>
          </ul>
          <h3>OpenTelemetry, o padr\xE3o aberto</h3>
          <p>O <strong>OpenTelemetry</strong> instrumenta a aplica\xE7\xE3o uma vez e envia os dados para qualquer ferramenta (Grafana, Jaeger, Datadog e outras). Trocar de fornecedor n\xE3o exige reescrever a instrumenta\xE7\xE3o. Bibliotecas comuns, como HTTP e drivers de banco, j\xE1 v\xEAm com instrumenta\xE7\xE3o autom\xE1tica.</p>
        `
      },
      {
        id: "11-4",
        titulo: "Seguran\xE7a: o OWASP Top 10 na pr\xE1tica",
        resumo: "O OWASP Top 10 \xE9 a lista das falhas de seguran\xE7a mais comuns na web, e a maioria se evita com h\xE1bitos simples.",
        aiTip: 'Pe\xE7a \xE0 IA: "Revise esta rota de API contra o OWASP Top 10: controle de acesso, inje\xE7\xE3o, falhas de autentica\xE7\xE3o, configura\xE7\xE3o e registro. Liste o que encontrou por ordem de gravidade."',
        conteudo: `
          <h2>A lista que todo full-stack deveria conhecer</h2>
          <p>O <strong>OWASP Top 10</strong> re\xFAne as falhas mais encontradas em aplica\xE7\xF5es web. Muitas j\xE1 apareceram neste curso:</p>
          <ul>
          <li><strong>Controle de acesso quebrado</strong> (o primeiro da lista): o guard que s\xF3 existe no front. Aula 4-3.</li>
          <li><strong>Inje\xE7\xE3o:</strong> montar SQL concatenando texto do usu\xE1rio. ORMs e consultas parametrizadas resolvem. Aula 2-5.</li>
          <li><strong>Falhas de criptografia:</strong> senha trafegando sem HTTPS. Aula 5-3.</li>
          <li><strong>Configura\xE7\xE3o insegura:</strong> CSP ausente, mensagens de erro com detalhes internos.</li>
          <li><strong>Falhas de registro e monitoramento:</strong> ataque que ningu\xE9m v\xEA. Aula 6-3.</li>
          </ul>
          <h3>Seguran\xE7a \xE9 um h\xE1bito de revis\xE3o</h3>
          <p>Pe\xE7a \xE0 IA para revisar cada rota nova contra a lista, e rode <code>npm audit</code> ou <code>pip-audit</code> no CI para depend\xEAncias com falhas conhecidas. A IA tamb\xE9m erra em seguran\xE7a: ela \xE9 uma segunda leitura, n\xE3o a \xFAnica.</p>
        `
      }
    ]
  },
  {
    id: "12",
    titulo: "Mercado: IA e Nuvem",
    descricao: "IA dentro do produto, login moderno, containers al\xE9m do Compose e quando o serverless compensa.",
    nivel: "avan\xE7ado",
    origem: "Tend\xEAncia de mercado",
    aulas: [
      {
        id: "12-1",
        titulo: "IA dentro do produto: a API chama o modelo",
        resumo: "Para usar IA no produto, a sua API chama o modelo com a chave guardada no servidor, controlando custo e dados pessoais.",
        aiTip: 'Pe\xE7a \xE0 IA: "Desenhe uma rota de API que chama um modelo de linguagem para resumir um texto, com a chave s\xF3 no servidor, limite de uso por pessoa, timeout e tratamento de resposta inv\xE1lida."',
        conteudo: `
          <h2>A mesma regra de sempre: credencial n\xE3o mora no navegador</h2>
          <p>Recursos de IA (resumir, classificar, responder perguntas) viraram item comum em produto. A arquitetura \xE9 a da aula 3-2: o navegador fala com a <strong>sua</strong> API, e a API chama o modelo com a chave guardada no servidor.</p>
          <h3>O que muda quando h\xE1 um modelo no caminho</h3>
          <ul>
          <li><strong>Custo por uso:</strong> cada chamada custa. Limite por pessoa e por minuto, e guarde em cache respostas repetidas.</li>
          <li><strong>Lat\xEAncia:</strong> respostas levam segundos. Mostre o texto chegando aos poucos (streaming) em vez de uma tela parada.</li>
          <li><strong>Sa\xEDda n\xE3o confi\xE1vel:</strong> valide o formato antes de usar, como qualquer dado externo. Pe\xE7a JSON e confira com um modelo Pydantic ou um schema.</li>
          <li><strong>Dados pessoais:</strong> o que vai no prompt sai do seu servidor. Pela LGPD, envie s\xF3 o necess\xE1rio.</li>
          </ul>
        `
      },
      {
        id: "12-2",
        titulo: "RAG e busca por significado com pgvector",
        resumo: "RAG faz a IA responder a partir dos seus documentos, buscando os trechos mais parecidos com a pergunta.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique RAG (gera\xE7\xE3o aumentada por recupera\xE7\xE3o) e mostre como guardar embeddings no PostgreSQL com pgvector e buscar os trechos mais parecidos com uma pergunta."',
        conteudo: `
          <h2>Responder com os seus documentos, n\xE3o com a mem\xF3ria do modelo</h2>
          <p>Um modelo n\xE3o conhece os normativos da sua secretaria. A t\xE9cnica <strong>RAG</strong> resolve assim:</p>
          <ol>
          <li>Os documentos s\xE3o divididos em trechos, e cada trecho vira um <strong>embedding</strong> (um vetor de n\xFAmeros que representa o significado).</li>
          <li>Na pergunta, busca-se os trechos de significado mais pr\xF3ximo.</li>
          <li>O modelo recebe a pergunta junto com esses trechos e responde a partir deles, citando a fonte.</li>
          </ol>
          <h3>Sem banco novo</h3>
          <p>A extens\xE3o <strong>pgvector</strong> guarda e busca vetores dentro do pr\xF3prio PostgreSQL. Para muitos sistemas, isso evita adotar um banco vetorial separado: os trechos ficam ao lado dos dados que j\xE1 existem, com as mesmas permiss\xF5es e o mesmo backup.</p>
          <pre><code>SELECT trecho FROM documentos
ORDER BY embedding &lt;=&gt; $1   -- dist\xE2ncia at\xE9 o vetor da pergunta
LIMIT 5;</code></pre>
        `
      },
      {
        id: "12-3",
        titulo: "Login moderno: OIDC e passkeys",
        resumo: "Os logins modernos entregam a confer\xEAncia da senha a um provedor confi\xE1vel ou trocam a senha por uma chave no aparelho.",
        aiTip: 'Pe\xE7a \xE0 IA: "Compare login por LDAP direto, OpenID Connect (OIDC) com um provedor de identidade e passkeys (WebAuthn), com vantagens, riscos e quando usar cada um."',
        conteudo: `
          <h2>Para onde o login est\xE1 indo</h2>
          <p>O bind LDAP da aula 7-1 funciona bem dentro de uma rede corporativa. Fora dela, o mercado padronizou duas pe\xE7as:</p>
          <ul>
          <li><strong>OpenID Connect (OIDC):</strong> a aplica\xE7\xE3o n\xE3o v\xEA a senha. Ela redireciona para um provedor de identidade (Microsoft Entra ID, Google, Keycloak, gov.br), que devolve quem \xE9 a pessoa. \xC9 o "Entrar com..." que voc\xEA conhece.</li>
          <li><strong>Passkeys (WebAuthn):</strong> em vez de senha, uma chave criptogr\xE1fica guardada no aparelho e liberada por digital, rosto ou PIN. N\xE3o h\xE1 senha para vazar nem para cair em golpe de phishing.</li>
          </ul>
          <h3>O que continua igual</h3>
          <p>Seja qual for o login, a sess\xE3o segue a aula 7-2 (cookie httpOnly) e as permiss\xF5es seguem a aula 7-3. Trocar a forma de entrar n\xE3o muda quem protege o dado: a API.</p>
        `
      },
      {
        id: "12-4",
        titulo: "Containers al\xE9m do Compose",
        resumo: "Kubernetes coordena muitas c\xF3pias de containers em v\xE1rias m\xE1quinas; para sistemas pequenos, o Compose basta.",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique em linguagem simples o que o Kubernetes resolve que o Docker Compose n\xE3o resolve, e me ajude a decidir se um sistema com uma API e um banco precisa dele."',
        conteudo: `
          <h2>Compose para um servidor, orquestrador para muitos</h2>
          <p>O Docker Compose da aula 9-3 sobe tudo numa m\xE1quina. Quando o sistema precisa de v\xE1rias m\xE1quinas, r\xE9plicas e atualiza\xE7\xE3o sem parar o servi\xE7o, entra um <strong>orquestrador</strong>, e o mais usado \xE9 o <strong>Kubernetes</strong>.</p>
          <h3>O que ele faz</h3>
          <ul>
          <li>Mant\xE9m o n\xFAmero de c\xF3pias que voc\xEA pediu e recria as que ca\xEDrem.</li>
          <li>Atualiza aos poucos (rolling update), sem derrubar o servi\xE7o.</li>
          <li>Distribui as requisi\xE7\xF5es entre as c\xF3pias e escala conforme a carga.</li>
          </ul>
          <h3>Quando n\xE3o precisa</h3>
          <p>Uma intranet com centenas de usu\xE1rios roda muito bem num servidor com Compose. Kubernetes traz custo de opera\xE7\xE3o real. Saiba ler um manifesto e entender os conceitos (pod, deployment, service), porque as vagas pedem, mas adote quando o problema existir. Servi\xE7os gerenciados de containers (como Cloud Run ou o Render) ficam no meio do caminho.</p>
        `
      },
      {
        id: "12-5",
        titulo: "Serverless e edge: quando compensa",
        resumo: "Serverless cobra s\xF3 pelo uso e escala sozinho, em troca de cold start, limite de tempo e depend\xEAncia do fornecedor.",
        aiTip: 'Pe\xE7a \xE0 IA: "Compare hospedar uma API num servidor sempre ligado, em fun\xE7\xF5es serverless e na edge, considerando custo, cold start, limite de tempo e acesso ao banco."',
        conteudo: `
          <h2>Pagar pelo uso, aceitando as regras do jogo</h2>
          <p>Em vez de um servidor ligado o tempo todo, <strong>fun\xE7\xF5es serverless</strong> sobem s\xF3 quando chega uma requisi\xE7\xE3o. Na <strong>edge</strong>, rodam em servidores espalhados pelo mundo, perto de quem acessa. O middleware deste site \xE9 um exemplo: roda na Vercel antes da p\xE1gina.</p>
          <h3>O que voc\xEA ganha</h3>
          <ul>
          <li>Custo perto de zero quando ningu\xE9m usa.</li>
          <li>Escala autom\xE1tica nos picos.</li>
          </ul>
          <h3>O que voc\xEA aceita</h3>
          <ul>
          <li><strong>Cold start</strong>, como na aula 10-1.</li>
          <li>Limite de tempo por execu\xE7\xE3o: tarefas longas v\xE3o para filas ou agendamentos.</li>
          <li>Conex\xF5es com banco precisam de pool externo, porque cada fun\xE7\xE3o abriria a sua.</li>
          <li>Depend\xEAncia do fornecedor: o c\xF3digo fica preso \xE0s regras da plataforma.</li>
          </ul>
          <p>Para APIs com tr\xE1fego irregular, compensa. Para um sistema interno com uso constante e banco local, um servidor comum \xE9 mais simples.</p>
        `
      }
    ]
  }
];

// src/app/dados/decisoes.data.ts
var DECISOES = [
  {
    id: "navegador-so-fala-com-a-api",
    titulo: "O navegador s\xF3 fala com a API",
    origem: "Intranet SEDSODH",
    contexto: "A intranet integra Active Directory, GLPI, Zabbix e um servidor de PDF, todos com credenciais e endere\xE7os internos.",
    decisao: "Nenhum sistema interno \xE9 chamado pelo navegador. A API \xE9 a \xFAnica porta: guarda as credenciais, aplica as permiss\xF5es e registra a auditoria.",
    consequencias: [
      "Credenciais e endere\xE7os internos nunca chegam ao navegador.",
      "Toda integra\xE7\xE3o precisa de uma rota na API, o que d\xE1 mais trabalho no come\xE7o.",
      "Trocar a vers\xE3o de um sistema integrado afeta s\xF3 a API."
    ],
    aula: "3-2"
  },
  {
    id: "mesma-linguagem-dos-dois-lados",
    titulo: "TypeScript no front e na API da intranet",
    origem: "Intranet SEDSODH",
    contexto: "Sistema interno com muitas regras de neg\xF3cio, mantido por uma equipe pequena que j\xE1 usa Angular.",
    decisao: "Angular no front e NestJS na API, os dois em TypeScript, no mesmo reposit\xF3rio (monorepo).",
    consequencias: [
      "Uma pessoa consegue mudar a tela e a rota no mesmo commit.",
      "Os conceitos se repetem (inje\xE7\xE3o de depend\xEAncia, decorators, m\xF3dulos).",
      "Para dados e planilhas, outra pilha pode ser melhor: a OPI API usa Python."
    ],
    aula: "3-4"
  },
  {
    id: "toda-rota-exige-login",
    titulo: "Toda rota exige login, a n\xE3o ser que diga o contr\xE1rio",
    origem: "Intranet SEDSODH",
    contexto: "Esquecer um guard numa rota nova \xE9 f\xE1cil e silencioso: ningu\xE9m percebe at\xE9 o dado vazar.",
    decisao: "Um guard global exige sess\xE3o em todas as rotas. As exce\xE7\xF5es s\xE3o expl\xEDcitas, com @Publica() ou @Leitura(), e a leitura sem login s\xF3 vale para IPs de rede privada.",
    consequencias: [
      "O padr\xE3o \xE9 o caminho seguro: esquecer algo resulta em 401, n\xE3o em vazamento.",
      "Cada exce\xE7\xE3o fica vis\xEDvel no c\xF3digo, em cima da rota.",
      "Testes precisam simular uma sess\xE3o para quase tudo."
    ],
    aula: "5-2"
  },
  {
    id: "sem-senha-guardada",
    titulo: "Login pelo Active Directory, sem guardar senha",
    origem: "Intranet SEDSODH",
    contexto: "Os servidores j\xE1 t\xEAm conta no AD. Criar outra senha seria mais um cadastro para manter e mais um risco de vazamento.",
    decisao: "A API confere a senha fazendo bind no AD por LDAPS e descarta em seguida. Papel e m\xF3dulos v\xEAm dos grupos do AD.",
    consequencias: [
      "Mesma senha do Windows; desligar a conta no AD encerra o acesso.",
      "Sem tabela de senhas para proteger.",
      "Se o AD estiver fora do ar, ningu\xE9m entra. A conta de emerg\xEAncia fica documentada."
    ],
    aula: "7-1"
  },
  {
    id: "token-em-cookie-httponly",
    titulo: "Sess\xE3o em cookie httpOnly, n\xE3o no localStorage",
    origem: "Intranet SEDSODH",
    contexto: "Um script malicioso injetado na p\xE1gina leria qualquer token guardado no localStorage.",
    decisao: "O JWT vai num cookie httpOnly, SameSite=Strict e Secure. O front pergunta \xE0 API quem est\xE1 logado.",
    consequencias: [
      "Nenhum JavaScript da p\xE1gina l\xEA o token.",
      "SameSite=Strict fecha a porta para CSRF.",
      "O front e a API precisam estar no mesmo site (o Nginx resolve com /api)."
    ],
    aula: "7-2"
  },
  {
    id: "pglite-em-desenvolvimento",
    titulo: "PGlite quando n\xE3o h\xE1 banco configurado",
    origem: "Intranet SEDSODH",
    contexto: "Nem toda m\xE1quina da secretaria permite instalar PostgreSQL ou Docker, e isso travava quem queria contribuir.",
    decisao: "Com DATABASE_URL vazia, a API sobe com PGlite (Postgres em WebAssembly) num arquivo local, com o mesmo SQL e as mesmas migra\xE7\xF5es.",
    consequencias: [
      "Clonar e rodar leva minutos, sem instalar nada al\xE9m do Node.",
      "Desenvolvimento e produ\xE7\xE3o usam o mesmo dialeto de SQL.",
      "O log avisa quando o PGlite est\xE1 em uso, para n\xE3o confundir com produ\xE7\xE3o."
    ],
    aula: "6-2"
  },
  {
    id: "auditoria-sem-conteudo",
    titulo: "Auditoria registra quem, o qu\xEA e quando, nunca o conte\xFAdo",
    origem: "Intranet SEDSODH",
    contexto: "Um \xF3rg\xE3o p\xFAblico precisa prestar contas, mas tamb\xE9m cumprir a LGPD e minimizar dados pessoais.",
    decisao: "Cada a\xE7\xE3o gera uma linha com login, a\xE7\xE3o, alvo, data e IP. Textos, anexos e documentos n\xE3o entram na auditoria.",
    consequencias: [
      'D\xE1 para responder "quem mudou isso?" sem criar um segundo banco de dados pessoais.',
      "Falha ao auditar n\xE3o derruba a requisi\xE7\xE3o, mas vai para o log."
    ],
    aula: "6-3"
  },
  {
    id: "snapshots-imutaveis",
    titulo: "Dado publicado vira snapshot e n\xE3o se reescreve",
    origem: "OPI API",
    contexto: "Indicadores p\xFAblicos s\xE3o citados em relat\xF3rios. Se o dado de ontem mudar sem registro, ningu\xE9m consegue conferir nada.",
    decisao: 'Cada coleta gera um snapshot datado, escrito por inteiro antes de virar o "atual" (publica\xE7\xE3o at\xF4mica).',
    consequencias: [
      "Qualquer n\xFAmero citado pode ser conferido depois.",
      "Voltar para a vers\xE3o anterior \xE9 trocar um ponteiro.",
      "O armazenamento cresce com o tempo e precisa de uma pol\xEDtica de reten\xE7\xE3o."
    ],
    aula: "8-3"
  },
  {
    id: "fonte-fora-do-ar",
    titulo: "Fonte fora do ar usa o \xFAltimo resultado bom",
    origem: "OPI API",
    contexto: "Portais p\xFAblicos saem do ar, mudam de endere\xE7o e acrescentam colunas sem aviso.",
    decisao: 'Cada coletor guarda o \xFAltimo resultado bom e o usa quando a fonte falha, marcando a data do dado. Modelos com extra="allow" aceitam colunas novas.',
    consequencias: [
      "Um portal fora do ar deixa um indicador atrasado, n\xE3o o painel em branco.",
      "\xC9 preciso mostrar a data de refer\xEAncia, sen\xE3o o dado antigo parece novo."
    ],
    aula: "8-2"
  },
  {
    id: "middleware-num-arquivo-so",
    titulo: "Middleware da Vercel gerado num arquivo s\xF3",
    origem: "sites os.eti.br",
    contexto: "Um middleware.ts que importava outro arquivo passou no teste local e derrubou a produ\xE7\xE3o com erro 500: o import n\xE3o foi empacotado.",
    decisao: "A l\xF3gica fica em src/borda/borda.ts e o middleware.js \xE9 gerado com esbuild. O CI regenera e falha se o arquivo n\xE3o estiver em dia.",
    consequencias: [
      "O que roda na Vercel \xE9 exatamente o que foi testado.",
      "Ningu\xE9m edita o middleware.js \xE0 m\xE3o; o aviso est\xE1 no topo do arquivo."
    ],
    aula: "9-4"
  }
];

// src/borda/borda.ts
var SITE = "https://fullstack.os.eti.br";
var NOME = "Full-stack na pr\xE1tica";
var CAPA = `${SITE}/og-cover.png`;
var ROBO = /(facebookexternalhit|facebookcatalog|whatsapp|telegrambot|slackbot|twitterbot|discordbot|linkedinbot|embedly|pinterest|redditbot|skypeuripreview|vkshare|quora link preview)/i;
var TERMINAL = /^(curl|wget|httpie|xh)\//i;
var POWERSHELL = /PowerShell\//i;
var TRILHA = MODULOS.flatMap(
  (m) => m.aulas.map((a, i) => ({ modulo: m, aula: a, numero: i + 1 }))
);
var dois = (n) => String(n).padStart(2, "0");
var ENTIDADES = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"' };
var semTags = (html) => html.replace(/<[^>]+>/g, "").replace(/&(lt|gt|amp|quot);/g, (e) => ENTIDADES[e]);
function prosa(html) {
  return semTags(
    html.replace(/<li>/g, "\n  \u2022 ").replace(/<blockquote>\s*/g, "\n  > ").replace(/<\/(p|h2|h3|ul|ol|blockquote)>/g, "\n").replace(/<(h2|h3)>/g, "\n## ")
  ).split("\n").map((l) => l.trim().replace(/^•/, "  \u2022").replace(/^>/, "  >")).join("\n");
}
function textoPuro(html) {
  return html.split(/(<pre>[\s\S]*?<\/pre>)/).map(
    (parte) => parte.startsWith("<pre>") ? "\n" + semTags(parte).split("\n").map((l) => `    ${l}`).join("\n") + "\n" : prosa(parte)
  ).join("").replace(/\n{3,}/g, "\n\n").trim();
}
function resumo(aula) {
  const limpo = (aula.resumo || aula.titulo).replace(/\s+/g, " ");
  return limpo.length > 160 ? `${limpo.slice(0, 157).trimEnd()}\u2026` : limpo;
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function htmlDaPrevia({ titulo, descricao, url }) {
  const t = esc(titulo);
  const d = esc(descricao);
  const u = esc(url);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${NOME}">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${CAPA}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${CAPA}">
</head><body><h1>${t}</h1><p>${d}</p><a href="${u}">Abrir no ${NOME}</a></body></html>`;
}
function previaDe(caminho) {
  const [, tipo, id] = caminho.split("/");
  if (tipo === "aula") {
    const item = TRILHA.find((t) => t.aula.id === id);
    if (!item) return void 0;
    return {
      titulo: `${item.aula.titulo} \xB7 ${NOME}`,
      descricao: resumo(item.aula),
      url: `${SITE}/aula/${item.aula.id}`
    };
  }
  if (tipo === "modulos") {
    const m = MODULOS.find((x) => x.id === id);
    if (!m) return void 0;
    return {
      titulo: `M\xF3dulo ${m.id}: ${m.titulo} \xB7 ${NOME}`,
      descricao: `${m.descricao} ${m.aulas.length} aulas.`,
      url: `${SITE}/modulos/${m.id}`
    };
  }
  return void 0;
}
function pintor(cores) {
  const c = (codigo, t) => cores ? `\x1B[${codigo}m${t}\x1B[0m` : t;
  return {
    ceu: (t) => c("38;2;56;189;248", t),
    forte: (t) => c("1", t),
    fraco: (t) => c("2", t)
  };
}
function cartao(cores) {
  const { ceu, forte, fraco } = pintor(cores);
  const total = TRILHA.length;
  const linhas = MODULOS.map(
    (m) => `   ${ceu(dois(m.id))}  ${m.titulo.padEnd(46)}${fraco(`${m.aulas.length} aulas`)}`
  );
  return [
    "",
    `   ${forte("fullstack")}${ceu("\u2261")}   ${forte(NOME)}`,
    `               Do navegador ao banco, ${ceu("com sistemas reais.")}`,
    `               ${fraco(`${MODULOS.length} m\xF3dulos \xB7 ${total} aulas \xB7 ${DECISOES.length} decis\xF5es \xB7 em portugu\xEAs`)}`,
    "",
    ...linhas,
    "",
    `   ${fraco("site".padEnd(10))}${ceu(SITE)}`,
    `   ${fraco("ler aula".padEnd(10))}curl ${SITE.replace("https://", "")}/aula/1-1`,
    `   ${fraco("decis\xF5es".padEnd(10))}curl ${SITE.replace("https://", "")}/decisoes`,
    `   ${fraco("c\xF3digo".padEnd(10))}https://github.com/marcosgmrs/fullstack`,
    "",
    ""
  ].join("\n");
}
function aulaNoTerminal(id, cores) {
  const i = TRILHA.findIndex((t) => t.aula.id === id);
  if (i < 0) return void 0;
  const { modulo, aula, numero } = TRILHA[i];
  const proxima = TRILHA[i + 1]?.aula;
  const { ceu, forte, fraco } = pintor(cores);
  const corpo = textoPuro(aula.conteudo).split("\n").map((l) => l.startsWith("## ") ? forte(l.slice(3)) : l).map((l) => `   ${l}`).join("\n");
  return [
    "",
    `   ${ceu(`// m\xF3dulo ${dois(modulo.id)} \xB7 aula ${numero} de ${modulo.aulas.length}`)}`,
    `   ${forte(aula.titulo)}`,
    "",
    `   ${ceu("em uma frase")}  ${aula.resumo}`,
    "",
    corpo,
    "",
    ...aula.aiTip ? [`   ${ceu("prompt para testar")}`, `   ${aula.aiTip}`, ""] : [],
    `   ${fraco("no navegador")}  ${SITE}/aula/${aula.id}`,
    ...proxima ? [`   ${fraco("pr\xF3xima")}       curl ${SITE.replace("https://", "")}/aula/${proxima.id}`] : [],
    "",
    ""
  ].join("\n");
}
function decisoesNoTerminal(cores) {
  const { ceu, forte, fraco } = pintor(cores);
  const blocos = DECISOES.map((d, i) => [
    `   ${ceu(`ADR ${String(i + 1).padStart(3, "0")}`)}  ${forte(d.titulo)}  ${fraco(`(${d.origem})`)}`,
    `   ${d.decisao}`,
    `   ${fraco(`aula ${d.aula} \xB7 ${SITE}/decisoes#${d.id}`)}`,
    ""
  ]).flat();
  return ["", `   ${ceu("// registro de decis\xF5es")}`, "", ...blocos, ""].join("\n");
}
function sitemap() {
  const urls = [
    "/",
    "/modulos",
    "/decisoes",
    "/ferramentas",
    "/glossario",
    ...MODULOS.map((m) => `/modulos/${m.id}`),
    ...TRILHA.map((t) => `/aula/${t.aula.id}`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc></url>`).join("\n")}
</urlset>
`;
}
function responder(request) {
  const url = new URL(request.url);
  const ua = request.headers.get("user-agent") || "";
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemap(), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600"
      }
    });
  }
  const terminal = TERMINAL.test(ua);
  if (terminal || POWERSHELL.test(ua)) {
    const id = url.pathname.startsWith("/aula/") ? url.pathname.split("/")[2] : void 0;
    const texto = url.pathname === "/decisoes" ? decisoesNoTerminal(terminal) : id ? aulaNoTerminal(id, terminal) : cartao(terminal);
    if (texto) {
      return new Response(texto, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          Vary: "User-Agent"
        }
      });
    }
    return;
  }
  if (ROBO.test(ua)) {
    const previa = previaDe(url.pathname);
    if (previa) {
      return new Response(htmlDaPrevia(previa), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          Vary: "User-Agent"
        }
      });
    }
  }
  return;
}

export default function middleware(request) {
  return responder(request);
}
