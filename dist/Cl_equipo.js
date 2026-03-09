export default class Cl_equipo {
    acJuegosGanados;
    acJuegosTotales;
    constructor() {
        this.acJuegosGanados = 0;
        this.acJuegosTotales = 0;
    }
    procesarJuego(j) {
        // Incrementamos el contador de juegos totales
        this.acJuegosTotales++;
        // Si el resultado es 1, sumamos a juegos ganados
        if (j.resultado === 1) {
            this.acJuegosGanados++;
        }
    }
    porcentajeVictorias() {
        if (this.acJuegosTotales === 0)
            return 0;
        return (this.acJuegosGanados / this.acJuegosTotales) * 100;
    }
}
