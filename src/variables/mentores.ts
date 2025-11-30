import { eq, and, or } from "../logic/logic.js";

/**
 * Define las relaciones de mentoría entre héroes.
 * @param {any} heroeVar - Variable lógica que representa al héroe aprendiz.
 * @param {any} mentorVar - Variable lógica que representa al mentor.
 * @returns {*} Objetivo lógico que se satisface si mentorVar es mentor de heroeVar.
 */
export function mentores (heroeVar: any, mentorVar: any) {
  return or(
    and(eq(heroeVar, "Robin"), eq(mentorVar, "Batman")),
    and(eq(heroeVar, "Spider-man"), eq(mentorVar, "Ironman")),
  );
}