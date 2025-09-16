"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CriarTarefaCasoDeUso_1 = require("../../application/CriarTarefaCasoDeUso");
const Tarefa_1 = require("../../domain/Tarefa");
describe('Caso de uso: CriarTarefa', () => {
    it('deve criar e retornar uma tarefa', () => {
        const casoDeUso = new CriarTarefaCasoDeUso_1.CriarTarefaCasoDeUso();
        const dadosDaTarefa = { titulo: 'Estudar DDD' };
        const tarefa = casoDeUso.executar(dadosDaTarefa);
        expect(tarefa).toBeInstanceOf(Tarefa_1.Tarefa);
        expect(tarefa.id).toBeDefined();
        expect(tarefa.titulo).toBe(dadosDaTarefa.titulo);
        expect(tarefa.concluida).toBe(false);
    });
});
