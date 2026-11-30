import { computed, inject, Injectable, signal } from '@angular/core';
import { CursoService } from './curso.service';
import { Modulo } from '../dados/curso.data';

const CHAVE = 'fullstack.progresso';

function lerSalvo(): string[] {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const lista: unknown = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Aulas concluídas, guardadas só no navegador (sem conta, sem servidor).
 * Estado em signal; tudo o que é derivado (percentuais, próxima aula) é computed().
 */
@Injectable({ providedIn: 'root' })
export class ProgressoService {
  private readonly curso = inject(CursoService);
  private readonly concluidas = signal<ReadonlySet<string>>(new Set(lerSalvo()));

  readonly totalConcluidas = computed(() => this.concluidas().size);

  readonly percentual = computed(() =>
    this.curso.totalAulas ? Math.round((this.totalConcluidas() / this.curso.totalAulas) * 100) : 0,
  );

  /** Primeira aula ainda não concluída, na ordem do curso */
  readonly proximaAula = computed(() => {
    const feitas = this.concluidas();
    return this.curso.trilha.find((item) => !feitas.has(item.aula.id));
  });

  readonly comecou = computed(() => this.totalConcluidas() > 0);

  concluida(idAula: string): boolean {
    return this.concluidas().has(idAula);
  }

  /** Retorna true se a aula ficou marcada como concluída */
  alternar(idAula: string): boolean {
    const nova = new Set(this.concluidas());
    const marcou = !nova.delete(idAula);
    if (marcou) nova.add(idAula);
    this.concluidas.set(nova);
    this.salvar();
    return marcou;
  }

  feitasNoModulo(modulo: Modulo): number {
    const feitas = this.concluidas();
    return modulo.aulas.filter((a) => feitas.has(a.id)).length;
  }

  moduloCompleto(modulo: Modulo): boolean {
    return this.feitasNoModulo(modulo) === modulo.aulas.length;
  }

  private salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify([...this.concluidas()]));
    } catch {
      /* navegação privada: só não lembra */
    }
  }
}
