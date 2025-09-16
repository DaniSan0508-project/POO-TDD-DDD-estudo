// src/routes.ts
import { Router, Request, Response } from 'express';

import { TarefaController } from './controllers/TarefaController';
import { CriarTarefaCasoDeUso } from './application/CriarTarefaCasoDeUso';

const router = Router();

const criarTarefaCasoDeUso = new CriarTarefaCasoDeUso();
const tarefaController = new TarefaController(criarTarefaCasoDeUso);


router.post('/tarefas', (req: Request, res: Response) => {
    return tarefaController.handle(req, res);
});


export { router };