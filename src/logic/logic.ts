import { logic } from "logicjs";

/**
 * Módulo que exporta las funciones principales de LogicJS para programación lógica.
 * LogicJS permite crear y ejecutar consultas lógicas usando variables y objetivos.
 */

// Desestructuramos las funciones necesarias
const lvar = logic.lvar,
  eq = logic.eq,
  and = logic.and,
  or = logic.or,
  run = logic.run;

export { logic, lvar, eq, and, or, run };