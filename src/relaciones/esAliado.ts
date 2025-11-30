import { aliados } from "../variables/aliados.js";

/**
 * Verifica si dos héroes son aliados.
 * @param {any} heroeVar - Variable lógica que representa al primer héroe.
 * @param {any} aliadoVar - Variable lógica que representa al posible aliado.
 * @returns {*} Objetivo lógico que se satisface si los héroes son aliados.
 */
export function esAliado (heroeVar: any, aliadoVar: any) {
  return aliados(heroeVar, aliadoVar);
}