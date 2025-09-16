"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TarefaController = void 0;
class TarefaController {
    constructor(criarTarefaCasoDeUso) {
        this.criarTarefaCasoDeUso = criarTarefaCasoDeUso;
    }
    handle(req, res) {
        try {
            const { titulo } = req.body;
            const tarefa = this.criarTarefaCasoDeUso.executar({ titulo });
            return res.status(201).json(tarefa);
        }
        catch (err) {
            return res.status(400).json({ error: err.message });
        }
    }
}
exports.TarefaController = TarefaController;
