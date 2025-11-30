import { esAliado } from "./esAliado.js";
import { esMentor } from "./esMentor.js";
import { and, or } from "../logic/logic.js";

/**
 * Verifica si dos héroes forman un par.
 * Dos héroes son par si son aliados (en cualquier dirección) O tienen una relación de mentoría (en cualquier dirección).
 * @param {any} heroe1Var - Variable lógica que representa al primer héroe.
 * @param {any} heroe2Var - Variable lógica que representa al segundo héroe.
 * @returns {*} Objetivo lógico que se satisface si los héroes forman un par.
 */
export function esParHeroe(heroe1Var: any, heroe2Var: any) {
    return or(
        or(esAliado(heroe1Var, heroe2Var), esAliado(heroe2Var, heroe1Var)),
        or(esMentor(heroe1Var, heroe2Var), esMentor(heroe2Var, heroe1Var))
    );
}