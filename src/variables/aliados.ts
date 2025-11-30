import { eq, and, or } from "../logic/logic.js";

/**
 * Define las relaciones de alianza entre héroes.
 * @param {any} heroeVar - Variable lógica que representa al héroe.
 * @param {any} aliadoVar - Variable lógica que representa al aliado.
 * @returns {*} Objetivo lógico que se satisface si heroeVar y aliadoVar son aliados.
 */
export function aliados (heroeVar: any, aliadoVar: any) {
  return or(
    and(eq(heroeVar, "Batman"), eq(aliadoVar, "Robin")),
    and(eq(heroeVar, "Ironman"), eq(aliadoVar, "Spider-man")),
    and(eq(heroeVar, "Wonder Woman"), eq(aliadoVar, "Superman"))
  );
}