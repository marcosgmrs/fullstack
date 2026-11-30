import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoService, doisDigitos } from '../../core/curso.service';
import { ProgressoService } from '../../core/progresso.service';
import { DECISOES } from '../../dados/decisoes.data';
import { FERRAMENTAS } from '../../dados/ferramentas.data';
import { SITE } from '../../site.config';

interface Etapa {
  camada: string;
  faz: string;
  /** Profundidade no rastreamento (quem chamou quem) */
  nivel: number;
  inicio: number;
  duracao: number;
}

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  protected readonly curso = inject(CursoService);
  protected readonly progresso = inject(ProgressoService);
  protected readonly site = SITE;
  protected readonly doisDigitos = doisDigitos;
  protected readonly totalFerramentas = FERRAMENTAS.length;
  protected readonly totalDecisoes = DECISOES.length;
  protected readonly primeiraAula = this.curso.trilha[0].aula;

  /** Abrir um chamado na intranet, parada por parada (a aula 3-1 conta a história) */
  protected readonly etapas: Etapa[] = [
    { camada: 'navegador', faz: 'Angular envia o formulário', nivel: 0, inicio: 0, duracao: 172 },
    { camada: 'nginx', faz: 'repassa /api para a API', nivel: 1, inicio: 3, duracao: 166 },
    { camada: 'api', faz: 'sessão, módulo e validação', nivel: 2, inicio: 5, duracao: 162 },
    { camada: 'glpi', faz: 'abre o chamado', nivel: 3, inicio: 14, duracao: 128 },
    { camada: 'postgres', faz: 'grava a auditoria', nivel: 3, inicio: 147, duracao: 9 },
  ];
  protected readonly total = 172;

  protected readonly sistemas = [
    {
      nome: 'Primeiros passos',
      pilha: 'HTML · JavaScript · terminal · Node',
      resumo:
        'Do HTML que você já sabe ao primeiro sistema completo: uma página que busca dados num servidor escrito por você. Depois, HTTP, Git, TypeScript e SQL.',
      modulos: '1 e 2',
    },
    {
      nome: 'Intranet SEDSODH',
      pilha: 'Angular 22 · NestJS · PostgreSQL · Docker',
      resumo:
        'Login pelo Active Directory, módulos liberados por grupo, chamados integrados ao GLPI e ferramentas de PDF que não tiram o arquivo da rede.',
      modulos: '3 a 7 e 9',
    },
    {
      nome: 'OPI API',
      pilha: 'Python · FastAPI · GitHub Actions',
      resumo:
        'Coleta indicadores de fontes públicas, publica snapshots imutáveis e confere o próprio contrato a cada mudança.',
      modulos: '8 a 10',
    },
    {
      nome: 'OPI-RJ',
      pilha: 'React · Leaflet · Vercel',
      resumo:
        'O portal do Observatório da Pessoa Idosa: mapa dos 92 municípios, pensado para uma API que às vezes está dormindo.',
      modulos: '9 e 10',
    },
    {
      nome: 'O mercado',
      pilha: 'OpenAPI · Playwright · OpenTelemetry · pgvector',
      resumo:
        'O que as vagas pedem e ainda não está nesses sistemas: tipos de ponta a ponta, testes no navegador, observabilidade, IA no produto e nuvem.',
      modulos: '11 e 12',
    },
  ];

  /** Bastidores: o que realmente constrói e mantém este site */
  protected readonly bastidores = [
    { nome: 'Angular 22', papel: 'signals, rotas com lazy loading, sem zone.js' },
    { nome: 'Claude Code', papel: 'agente que edita, testa e faz commits; cada diff é revisado' },
    { nome: 'Vitest', papel: 'contrato do conteúdo: aulas, decisões, pilha e glossário' },
    { nome: 'GitHub Actions', papel: 'build e testes a cada push; links conferidos toda semana' },
    { nome: 'Vercel', papel: 'CSP, middleware com prévias, curl no terminal e sitemap' },
  ];
}
