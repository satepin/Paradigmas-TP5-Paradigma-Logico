import { aliados } from "../variables/aliados.js";
import { enemigos } from "../variables/enemigos.js";
import { mentores } from "../variables/mentores.js";
import { esParHeroe } from "../relaciones/esParHeroe.js";
import { lvar, run } from "../logic/logic.js";

/**
 * Consulta y muestra todos los aliados de un héroe específico.
 * @param {string} heroeStr - El nombre del héroe del cual buscar aliados.
 */
export function aliadosDe(heroeStr: string){
    const otro = lvar();
    const consulta = aliados(heroeStr, otro);
    const resultados = run(consulta, otro);
    imprimirResultados("Aliados de " + heroeStr, resultados);
}

/**
 * Consulta y muestra todos los enemigos de un héroe específico.
 * @param {string} heroeStr - El nombre del héroe del cual buscar enemigos.
 */
export function enemigosDe(heroeStr: string){
    const otro = lvar();
    const consulta = enemigos(heroeStr, otro);
    const resultados = run(consulta, otro);
    imprimirResultados("Enemigos de " + heroeStr, resultados);
}

/**
 * Consulta y muestra todos los mentores de un héroe específico.
 * @param {string} heroeStr - El nombre del héroe del cual buscar mentores.
 */
export function mentoresDe(heroeStr: string){
    const otro = lvar();
    const consulta = mentores(heroeStr, otro);
    const resultados = run(consulta, otro);
    imprimirResultados("Mentores de " + heroeStr, resultados);
}

/**
 * Consulta y muestra todos los pares de héroes que cumplen con la relación de ser par.
 * Utiliza la función esParHeroe para determinar los pares.
 * Muestra los resultados en la consola.
 */
export function todosLosPares(){
    const resultados = obtenerPares();
    const paresFiltrados = filtrarParesRepetidos(resultados as [string, string][]);
    imprimirPares(paresFiltrados);
}

/**
 * Obtiene todos los pares de héroes que cumplen con la relación de ser par.
 * Ejecuta la consulta lógica usando dos variables libres para encontrar todas las combinaciones posibles.
 * @returns {any[]} Array con todos los pares de héroes encontrados (puede contener duplicados).
 */
function obtenerPares(){
    const heroe1 = lvar();
    const heroe2 = lvar();
    const consulta = esParHeroe(heroe1, heroe2);
    const resultados = run(consulta, [heroe1, heroe2]);
    return resultados
}

/**
 * Filtra pares repetidos de un array de pares de héroes.
 * Considera que [A, B] y [B, A] son el mismo par y mantiene solo una ocurrencia.
 * @param {[string, string][]} pares - Array de pares de héroes a filtrar.
 * @returns {[string, string][]} Array de pares únicos sin duplicados.
 */
function filtrarParesRepetidos(pares: [string, string][]): [string, string][] {
    const paresUnicos = new Set<string>();
    const paresFiltrados: [string, string][] = [];
    for (const par of pares) {
        const [h1, h2] = par;
        const parOrdenado = [h1, h2].sort().join(',');
        if (!paresUnicos.has(parOrdenado)) {
            paresUnicos.add(parOrdenado);
            paresFiltrados.push(par);
        }
    }
    return paresFiltrados;
}

/**
 * Imprime los pares de héroes en formato legible.
 * @param {[string, string][]} pares - Array de pares de héroes a imprimir.
 */
function imprimirPares(pares: [string, string][]) {
    console.log("Pares de héroes:");
    for (const par of pares) {
        console.log(`- ${par[0]} y ${par[1]}`);
    }
}

function imprimirResultados(titulo: string, resultados: any[]){
    console.log(titulo + ":");
    if(resultados === undefined){
        console.log("  (ninguno)");
        return;
    }
    if(resultados.length === 0){
        console.log("  (ninguno)");
    } else {
        for(const resultado of resultados){
            console.log(" - " + resultado);
        }
    }
}