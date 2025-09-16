import { CriarTarefaCasoDeUso } from "../../application/CriarTarefaCasoDeUso";
import { Tarefa } from "../../domain/Tarefa";

describe('Caso de uso: CriarTarefa', () => {
    it('deve criar e retornar uma tarefa', () => {
        const casoDeUso = new CriarTarefaCasoDeUso();
        const dadosDaTarefa = { titulo: 'Estudar DDD' };
        const tarefa = casoDeUso.executar(dadosDaTarefa);
        expect(tarefa).toBeInstanceOf(Tarefa);
        expect(tarefa.id).toBeDefined();
        expect(tarefa.titulo).toBe(dadosDaTarefa.titulo);
        expect(tarefa.concluida).toBe(false);
    })
})