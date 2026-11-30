// =====================================================================
//  Contrato do conteúdo (mesma ideia do CI da OPI API: se o formato que
//  o site espera regredir, o teste falha antes do deploy).
//  Cada mensagem diz exatamente o que corrigir.
// =====================================================================
import { readFileSync } from 'node:fs';
import { MODULOS } from './curso.data';
import { CATEGORIAS, FERRAMENTAS } from './ferramentas.data';
import { DECISOES } from './decisoes.data';

const AULAS = MODULOS.flatMap((m) => m.aulas.map((a) => ({ ...a, modulo: m.id })));

/** Tags que o CSS .prosa sabe estilizar (e que o sanitizador do Angular mantém) */
const TAGS_PERMITIDAS = new Set([
  'h2',
  'h3',
  'p',
  'ul',
  'ol',
  'li',
  'strong',
  'em',
  'code',
  'pre',
  'blockquote',
  'span',
  'br',
  'a',
]);

describe('Conteúdo do curso', () => {
  it('módulos numerados em sequência, a partir de 1', () => {
    expect(MODULOS.map((m) => m.id)).toEqual(MODULOS.map((_, i) => String(i + 1)));
  });

  it('nenhuma aula com id repetido', () => {
    const ids = AULAS.map((a) => a.id);
    const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(repetidos, `ids repetidos: ${repetidos.join(', ')}`).toEqual([]);
  });

  it('id da aula combina com o módulo e segue a ordem (4-1, 4-2, ...)', () => {
    for (const m of MODULOS) {
      m.aulas.forEach((a, i) => {
        expect(a.id, `aula na posição ${i + 1} do módulo ${m.id}`).toBe(`${m.id}-${i + 1}`);
      });
    }
  });

  it('toda aula tem título e conteúdo de verdade', () => {
    for (const a of AULAS) {
      expect(a.titulo.trim().length, `título vazio na aula ${a.id}`).toBeGreaterThan(5);
      const texto = a.conteudo.replace(/<[^>]+>/g, '').trim();
      expect(texto.length, `aula ${a.id} está curta demais ou vazia`).toBeGreaterThan(120);
    }
  });

  it('o HTML das aulas usa só as tags permitidas', () => {
    for (const a of AULAS) {
      const tags = [...a.conteudo.matchAll(/<\/?([a-z0-9]+)/gi)].map((t) => t[1].toLowerCase());
      const proibidas = [...new Set(tags.filter((t) => !TAGS_PERMITIDAS.has(t)))];
      expect(proibidas, `aula ${a.id} usa <${proibidas.join('>, <')}>`).toEqual([]);
    }
  });

  it('tags de abertura e fechamento batem (sem HTML quebrado)', () => {
    for (const a of AULAS) {
      for (const tag of [
        'p',
        'ul',
        'ol',
        'li',
        'pre',
        'blockquote',
        'h2',
        'h3',
        'code',
        'strong',
      ]) {
        const abre = a.conteudo.match(new RegExp(`<${tag}[\\s>]`, 'g'))?.length ?? 0;
        const fecha = a.conteudo.match(new RegExp(`</${tag}>`, 'g'))?.length ?? 0;
        expect(fecha, `aula ${a.id}: <${tag}> abre ${abre} e fecha ${fecha}`).toBe(abre);
      }
    }
  });

  it('toda aula tem um resumo "em uma frase", sem HTML e sem exagero', () => {
    for (const a of AULAS) {
      expect(a.resumo.length, `resumo da aula ${a.id}`).toBeGreaterThan(40);
      expect(a.resumo.length, `resumo da aula ${a.id} longo demais`).toBeLessThanOrEqual(200);
      expect(a.resumo, `aula ${a.id}`).not.toMatch(/[<>]/);
    }
  });

  it('o curso começa em "primeiros passos" e o nível nunca volta atrás', () => {
    const ordem = ['primeiros passos', 'base', 'intermediário', 'avançado'];
    expect(MODULOS[0].nivel).toBe('primeiros passos');
    const posicoes = MODULOS.map((m) => ordem.indexOf(m.nivel));
    expect(posicoes).toEqual([...posicoes].sort((x, y) => x - y));
  });

  it('prompts para testar seguem o formato "Peça à IA: ..."', () => {
    for (const a of AULAS.filter((x) => x.aiTip)) {
      expect(a.aiTip, `aula ${a.id}`).toMatch(/^Peça à IA: ".+"$/s);
    }
  });
});

describe('Conteúdo público (o site é aberto)', () => {
  const tudo = JSON.stringify({ MODULOS, DECISOES, FERRAMENTAS });

  it('nenhum IP concreto de rede interna', () => {
    // Faixas genéricas (10.x, 192.168.x) podem aparecer; endereços completos, não
    expect(tudo.match(/\b(10|172|192)\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g) ?? []).toEqual([]);
  });

  it('nenhuma cara de segredo (senha, token ou chave com valor)', () => {
    expect(tudo).not.toMatch(/(senha|password|token|secret|api_key)\s*[:=]\s*['"][^'"]{6,}/i);
  });
});

describe('Decisões', () => {
  const idsAulas = new Set(AULAS.map((a) => a.id));

  it('ids únicos e em formato de slug (viram âncoras em /decisoes#id)', () => {
    const ids = DECISOES.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('cada decisão aponta para uma aula que existe', () => {
    for (const d of DECISOES) expect(idsAulas.has(d.aula), `${d.id} → aula ${d.aula}`).toBe(true);
  });

  it('contexto, decisão e ao menos duas consequências', () => {
    for (const d of DECISOES) {
      expect(d.contexto.length, d.id).toBeGreaterThan(40);
      expect(d.decisao.length, d.id).toBeGreaterThan(40);
      expect(d.consequencias.length, d.id).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('Ferramentas', () => {
  it('toda ferramenta diz onde é usada', () => {
    for (const f of FERRAMENTAS) expect(f.onde.trim(), f.nome).not.toBe('');
  });

  it('nomes únicos', () => {
    const nomes = FERRAMENTAS.map((f) => f.nome);
    expect(new Set(nomes).size).toBe(nomes.length);
  });

  it('links válidos e com HTTPS', () => {
    for (const f of FERRAMENTAS) {
      expect(() => new URL(f.link), f.nome).not.toThrow();
      expect(f.link, f.nome).toMatch(/^https:\/\//);
    }
  });

  it('toda categoria tem ferramenta e toda ferramenta tem categoria conhecida', () => {
    const ids = CATEGORIAS.map((c) => c.id);
    for (const f of FERRAMENTAS) expect(ids, f.nome).toContain(f.categoria);
    for (const c of CATEGORIAS) {
      expect(
        FERRAMENTAS.some((f) => f.categoria === c.id),
        `categoria ${c.id} vazia`,
      ).toBe(true);
    }
  });
});

describe('Glossário (public/assets/glossario.json)', () => {
  const termos: { termo: string; definicao: string }[] = JSON.parse(
    readFileSync('public/assets/glossario.json', 'utf-8'),
  );

  it('é uma lista de { termo, definicao } preenchidos', () => {
    expect(termos.length).toBeGreaterThan(20);
    for (const t of termos) {
      expect(Object.keys(t).sort()).toEqual(['definicao', 'termo']);
      expect(t.termo.trim(), JSON.stringify(t)).not.toBe('');
      expect(t.definicao.trim().length, t.termo).toBeGreaterThan(20);
    }
  });

  it('sem termos repetidos (ignorando maiúsculas)', () => {
    const nomes = termos.map((t) => t.termo.toLowerCase());
    const repetidos = nomes.filter((n, i) => nomes.indexOf(n) !== i);
    expect(repetidos).toEqual([]);
  });
});
