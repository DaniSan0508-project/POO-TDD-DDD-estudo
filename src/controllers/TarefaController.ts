import { CriarTarefaCasoDeUso } from "../application/CriarTarefaCasoDeUso";
import { Request, Response } from 'express';

export class TarefaController {
    constructor(private criarTarefaCasoDeUso: CriarTarefaCasoDeUso) { }

    handle(req: Request, res: Response): Response {
        try {
            const { titulo } = req.body;
            const tarefa = this.criarTarefaCasoDeUso.executar({ titulo });
            return res.status(201).json(tarefa);
        } catch (err: any) {
            return res.status(400).json({ error: err.message });
        }

    }
}