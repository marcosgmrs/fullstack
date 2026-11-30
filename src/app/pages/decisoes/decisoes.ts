import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService } from '../../core/curso.service';
import { DECISOES } from '../../dados/decisoes.data';

/**
 * Decisões de arquitetura no formato de um ADR curto (contexto, decisão,
 * consequências). Cada uma tem âncora própria: /decisoes#snapshots-imutaveis.
 */
@Component({
  selector: 'app-decisoes',
  imports: [RouterLink],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// registro de decisões</span>
      <h1>Decisões</h1>
      <p>
        Escolhas de arquitetura que estão em produção, no formato de um ADR curto: o que forçou a
        decisão, o que foi decidido e o preço pago por isso. Discordar é permitido; decidir sem
        registrar, não.
      </p>
    </header>

    <nav class="indice" aria-labelledby="indice-titulo">
      <h2 id="indice-titulo" class="visualmente-oculto">Índice das decisões</h2>
      <ol>
        @for (d of decisoes; track d.id; let i = $index) {
          <li>
            <a routerLink="/decisoes" [fragment]="d.id">
              <span class="num" aria-hidden="true">{{ numero(i) }}</span
              >{{ d.titulo }}
            </a>
          </li>
        }
      </ol>
    </nav>

    <div class="lista">
      @for (d of decisoes; track d.id; let i = $index) {
        <article class="decisao" [id]="d.id" [attr.aria-labelledby]="d.id + '-titulo'">
          <header>
            <span class="num">ADR {{ numero(i) }}</span>
            <h2 [id]="d.id + '-titulo'">{{ d.titulo }}</h2>
            <span class="etiqueta">na prática: {{ d.origem }}</span>
          </header>
          <dl>
            <div>
              <dt>Contexto</dt>
              <dd>{{ d.contexto }}</dd>
            </div>
            <div>
              <dt>Decisão</dt>
              <dd class="forte">{{ d.decisao }}</dd>
            </div>
            <div>
              <dt>Consequências</dt>
              <dd>
                <ul>
                  @for (c of d.consequencias; track c) {
                    <li>{{ c }}</li>
                  }
                </ul>
              </dd>
            </div>
          </dl>
          @if (curso.aula(d.aula); as item) {
            <a class="aula" [routerLink]="['/aula', d.aula]">
              Aula {{ d.aula }}: {{ item.aula.titulo }} <span aria-hidden="true">→</span>
            </a>
          }
        </article>
      }
    </div>
  `,
  styles: `
    .indice {
      margin-bottom: 40px;
    }
    .indice ol {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 4px 24px;
    }
    .indice a {
      display: flex;
      gap: 12px;
      padding: 6px 0;
      color: var(--cor-texto);
      font-size: 15px;
    }
    .indice a:hover {
      color: var(--cor-destaque);
    }
    .num {
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-destaque);
      flex-shrink: 0;
      padding-top: 2px;
    }
    .lista {
      display: grid;
      gap: 20px;
    }
    .decisao {
      display: grid;
      gap: 18px;
      padding: 28px 32px;
      border: 1px solid var(--cor-borda);
      border-left: 3px solid var(--cor-destaque-fundo);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      scroll-margin-top: 88px;
    }
    .decisao:target {
      border-color: var(--cor-destaque-borda);
      border-left-color: var(--cor-destaque-fundo);
    }
    .decisao header {
      display: grid;
      gap: 8px;
      justify-items: start;
    }
    h2 {
      font-size: 21px;
      line-height: 1.3;
    }
    dl {
      display: grid;
      gap: 14px;
    }
    dl > div {
      display: grid;
      grid-template-columns: 140px 1fr;
      gap: 16px;
    }
    dt {
      font-family: var(--fonte-mono);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--cor-texto-secundario);
      padding-top: 3px;
    }
    dd {
      color: var(--cor-texto-secundario);
      line-height: 1.65;
    }
    dd.forte {
      color: var(--cor-texto);
    }
    dd ul {
      display: grid;
      gap: 6px;
      padding-left: 18px;
    }
    .aula {
      justify-self: start;
      font-size: 14.5px;
      font-weight: 500;
    }
    @media (max-width: 700px) {
      .decisao {
        padding: 22px 20px;
      }
      dl > div {
        grid-template-columns: 1fr;
        gap: 4px;
      }
    }
  `,
})
export class Decisoes {
  protected readonly curso = inject(CursoService);
  protected readonly decisoes = DECISOES;

  protected numero(i: number): string {
    return String(i + 1).padStart(3, '0');
  }
}
