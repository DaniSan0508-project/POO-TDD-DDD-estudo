import { randomUUID } from 'crypto';
import { Tarefa } from '../domain/Tarefa';

interface CriarTarefaRequest {
    titulo: string;
}

export class CriarTarefaCasoDeUso {
    executar({ titulo }: CriarTarefaRequest): Tarefa {
        const id = randomUUID();
        const tarefa = new Tarefa(id, titulo, false);
        return tarefa;
    }
}