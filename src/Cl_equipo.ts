import Cl_juego from "./Cl_juego.js";

export default class Cl_equipo {
    private acJuegosGanados: number;
    private acJuegosTotales: number;

    constructor() {
        this.acJuegosGanados = 0;
        this.acJuegosTotales = 0;
    }

    procesarJuego(j: Cl_juego): void {
        // Incrementamos el contador de juegos totales
        this.acJuegosTotales++;
        
        // Si el resultado es 1, sumamos a juegos ganados
        if (j.resultado === 1) {
            this.acJuegosGanados++;
        }
    }

    porcentajeVictorias(): number {
        if (this.acJuegosTotales === 0) return 0;
        return (this.acJuegosGanados / this.acJuegosTotales) * 100;
    }
}