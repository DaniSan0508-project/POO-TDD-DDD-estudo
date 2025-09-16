"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
// src/routes.ts
const express_1 = require("express");
const TarefaController_1 = require("./controllers/TarefaController");
const CriarTarefaCasoDeUso_1 = require("./application/CriarTarefaCasoDeUso");
const router = (0, express_1.Router)();
exports.router = router;
const criarTarefaCasoDeUso = new CriarTarefaCasoDeUso_1.CriarTarefaCasoDeUso();
const tarefaController = new TarefaController_1.TarefaController(criarTarefaCasoDeUso);
router.post('/tarefas', (req, res) => {
    return tarefaController.handle(req, res);
});
