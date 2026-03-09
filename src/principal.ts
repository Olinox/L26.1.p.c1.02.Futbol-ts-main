/**
2.	FÚTBOL
Conociendo los resultados de varios juegos de tu equipo de fútbol, donde 1 es ganar y 0 es perder, hacer un programa que indique el porcentaje de juegos que ganaste.
Ej. Resultados de 6 juegos: 1, 1, 0, 1, 0, 1, 1
la salida requerida presenta el siguiente formato:
Ganaste el 66.67% de los juegos
*/
import Cl_juego from "./Cl_juego.js";
import Cl_equipo from "./Cl_equipo.js";

// Instanciamos los juegos según el ejemplo: 1, 1, 0, 1, 0, 1
const juego1 = new Cl_juego(1);
const juego2 = new Cl_juego(1);
const juego3 = new Cl_juego(0);
const juego4 = new Cl_juego(1);
const juego5 = new Cl_juego(0);
const juego6 = new Cl_juego(1);

const miEquipo = new Cl_equipo();

// Procesamos cada juego
miEquipo.procesarJuego(juego1);
miEquipo.procesarJuego(juego2);
miEquipo.procesarJuego(juego3);
miEquipo.procesarJuego(juego4);
miEquipo.procesarJuego(juego5);
miEquipo.procesarJuego(juego6);

let body = document.getElementById("body");
if (body) {
    body.innerHTML = `Ganaste el ${miEquipo.porcentajeVictorias().toFixed(2)}% de los juegos`;
}
