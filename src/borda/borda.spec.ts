import { responder, resumo, textoPuro } from './borda';
import { MODULOS } from '../app/dados/curso.data';
import { DECISOES } from '../app/dados/decisoes.data';

const pedir = (caminho: string, ua: string) =>
  responder(
    new Request(`https://fullstack.os.eti.br${caminho}`, { headers: { 'user-agent': ua } }),
  );

const CHROME = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36';

describe('middleware (borda)', () => {
  it('navegador segue para o Angular', () => {
    expect(pedir('/', CHROME)).toBeUndefined();
    expect(pedir('/aula/1-1', CHROME)).toBeUndefined();
  });

  it('Google e Bing veem o site de verdade, não a prévia', () => {
    expect(pedir('/aula/1-1', 'Mozilla/5.0 (compatible; Googlebot/2.1)')).toBeUndefined();
  });

  it('WhatsApp recebe as meta tags da aula', async () => {
    const r = pedir('/aula/3-3', 'WhatsApp/2.23.20.0')!;
    const html = await r.text();
    expect(r.headers.get('content-type')).toContain('text/html');
    expect(html).toContain('<meta property="og:title" content="Um repositório, várias peças');
    expect(html).toContain('og:image');
  });

  it('prévia de módulo também funciona; id inexistente segue para o site', async () => {
    const html = await pedir('/modulos/2', 'LinkedInBot/1.0')!.text();
    expect(html).toContain('Módulo 2:');
    expect(pedir('/aula/99-9', 'LinkedInBot/1.0')).toBeUndefined();
  });

  it('curl na raiz mostra a trilha com todos os módulos', async () => {
    const texto = await pedir('/', 'curl/8.5.0')!.text();
    for (const m of MODULOS) expect(texto).toContain(m.titulo);
  });

  it('curl numa aula mostra o texto, sem tags HTML', async () => {
    const texto = await pedir('/aula/1-1', 'curl/8.5.0')!.text();
    expect(texto).toContain('Do HTML ao sistema');
    expect(texto).toContain('Você já sabe a parte que as pessoas veem');
    expect(texto).toContain('em uma frase');
    expect(texto).not.toMatch(/<\/?(p|strong|li)>/);
  });

  it('curl em /decisoes lista todas as decisões', async () => {
    const texto = await pedir('/decisoes', 'curl/8.5.0')!.text();
    for (const d of DECISOES) expect(texto).toContain(d.titulo);
  });

  it('PowerShell recebe texto sem cores ANSI', async () => {
    const texto = await pedir(
      '/',
      'Mozilla/5.0 (Windows NT; Windows NT 10.0) WindowsPowerShell/5.1',
    )!.text();
    expect(texto).not.toContain('\x1b[');
  });

  it('sitemap lista todas as aulas', async () => {
    const xml = await pedir('/sitemap.xml', CHROME)!.text();
    const total = MODULOS.reduce((n, m) => n + m.aulas.length, 0);
    expect(xml.match(/\/aula\//g)?.length).toBe(total);
  });

  it('textoPuro e resumo', () => {
    expect(textoPuro('<p>Use <code>&lt;main&gt;</code></p><ul><li>um</li></ul>')).toBe(
      'Use <main>\n\n  • um',
    );
    const longo = { titulo: 't', resumo: 'palavra '.repeat(60) };
    expect(resumo(longo).length).toBeLessThanOrEqual(160);
  });
});
