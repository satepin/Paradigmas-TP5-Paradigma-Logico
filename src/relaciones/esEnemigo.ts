import { enemigos } from "../variables/enemigos.js";

/**
 * Verifica si dos personajes son enemigos.
 * @param {any} heroeVar - Variable lógica que representa al héroe.
 * @param {any} enemigoVar - Variable lógica que representa al posible enemigo.
 * @returns {*} Objetivo lógico que se satisface si los personajes son enemigos.
 */
export function esEnemigo (heroeVar: any, enemigoVar: any) {
  return enemigos(heroeVar, enemigoVar);
}