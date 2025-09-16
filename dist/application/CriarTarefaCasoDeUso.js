"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CriarTarefaCasoDeUso = void 0;
const crypto_1 = require("crypto");
const Tarefa_1 = require("../domain/Tarefa");
class CriarTarefaCasoDeUso {
    executar({ titulo }) {
        const id = (0, crypto_1.randomUUID)();
        const tarefa = new Tarefa_1.Tarefa(id, titulo, false);
        return tarefa;
    }
}
exports.CriarTarefaCasoDeUso = CriarTarefaCasoDeUso;
