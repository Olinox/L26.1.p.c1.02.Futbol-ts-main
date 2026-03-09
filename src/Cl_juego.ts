export default class Cl_juego {
    private _resultado: number = 0;

    constructor(resultado: number) {
        this.resultado = resultado;
    }

    set resultado(resultado: number) {
        this._resultado = +resultado;
    }

    get resultado(): number {
        return this._resultado;
    }
}
