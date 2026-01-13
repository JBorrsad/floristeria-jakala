/**
 * Reexporta las implementaciones de infraestructura.
 * NO exporta singletons - la instanciación se hace en presentation (composition root).
 */
export { HttpProductRepository } from './product';
