export default class Cl_juego {
    _resultado = 0;
    constructor(resultado) {
        this.resultado = resultado;
    }
    set resultado(resultado) {
        this._resultado = +resultado;
    }
    get resultado() {
        return this._resultado;
    }
}
