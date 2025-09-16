export class Tarefa {
    constructor(
        public readonly id: string,
        public readonly titulo: string,
        private _concluida: boolean
    ) {
        if (!titulo) {
            throw new Error('Título não pode ser vazio');
        }
    }

    public get concluida(): boolean {
        return this._concluida;
    }

    public concluir(): void {
        this._concluida = true;
    }
}
