import { eq, and, or } from "../logic/logic.js";

/**
 * Define las relaciones de enemistad entre héroes y villanos.
 * @param {any} heroeVar - Variable lógica que representa al héroe.
 * @param {any} enemigoVar - Variable lógica que representa al enemigo.
 * @returns {*} Objetivo lógico que se satisface si heroeVar y enemigoVar son enemigos.
 */
export function enemigos (heroeVar: any, enemigoVar: any) {
  return or(
    and(eq(heroeVar, "Batman"), eq(enemigoVar, "Joker")),
    and(eq(heroeVar, "Spider-man"), eq(enemigoVar, "Green Goblin")),
    and(eq(heroeVar, "Superman"), eq(enemigoVar, "Lex Luthor"))
  );
}