import { mentores } from "../variables/mentores.js";

/**
 * Verifica si existe una relación de mentoría entre dos héroes.
 * @param {any} heroeVar - Variable lógica que representa al héroe aprendiz.
 * @param {any} mentorVar - Variable lógica que representa al posible mentor.
 * @returns {*} Objetivo lógico que se satisface si mentorVar es mentor de heroeVar.
 */
export function esMentor (heroeVar: any, mentorVar: any) {
  return mentores(heroeVar, mentorVar);
}