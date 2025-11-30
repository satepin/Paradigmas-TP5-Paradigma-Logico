import { aliadosDe, enemigosDe, mentoresDe, todosLosPares } from "./consultas/consultas.js";

/**
 * Función principal que ejecuta las consultas de ejemplo.
 * Muestra aliados, enemigos, mentores y todos los pares de héroes.
 */
function main(){
    aliadosDe("Batman");
    enemigosDe("Superman");
    mentoresDe("Spider-man");
    todosLosPares();
}
main();