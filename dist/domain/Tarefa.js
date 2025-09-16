"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarefa = void 0;
class Tarefa {
    constructor(id, titulo, _concluida) {
        this.id = id;
        this.titulo = titulo;
        this._concluida = _concluida;
        if (!titulo) {
            throw new Error('Título não pode ser vazio');
        }
    }
    get concluida() {
        return this._concluida;
    }
    concluir() {
        this._concluida = true;
    }
}
exports.Tarefa = Tarefa;
