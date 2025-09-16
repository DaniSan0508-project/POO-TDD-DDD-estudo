"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Tarefa_1 = require("../domain/Tarefa");
describe('Entidade Tarefa', () => {
    it('não deve ser possível criar uma tarefa com título vazio', () => {
        expect(() => {
            new Tarefa_1.Tarefa('1', '', false);
        }).toThrow('Título não pode ser vazio');
    });
    it('criar uma tarefa com dados válidos', () => {
        const id = '1';
        const titulo = 'Tarefa teste';
        const concluida = true;
        const tarefa = new Tarefa_1.Tarefa(id, titulo, concluida);
        expect(tarefa.id).toBe(id);
        expect(tarefa.titulo).toBe(titulo);
        expect(tarefa.concluida).toBe(concluida);
    });
    it('deve marcar uma tarefa como concluida', () => {
        const tarefa = new Tarefa_1.Tarefa('1', 'Tarefa teste', false);
        tarefa.concluir();
        expect(tarefa.concluida).toBe(true);
    });
});
