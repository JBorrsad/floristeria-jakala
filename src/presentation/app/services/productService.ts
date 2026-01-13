/**
 * Composition Root - Product Service
 * 
 * Aquí se cablea la implementación concreta del repositorio con los casos de uso.
 * Este es el único lugar donde presentation conoce infrastructure.
 */
import { HttpProductRepository } from '@/infrastructure/product';
import { getProductsUseCase, getProductDetailUseCase } from '@/application/product';

/**
 * URL base de la API, leída desde variables de entorno.
 * Fallback a la URL de producción si no está definida.
 */
const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'https://dulces-petalos.jakala.es';

/**
 * Singleton del repositorio - solo existe en presentation.
 * Se inyecta la URL base desde las variables de entorno.
 */
const repo = new HttpProductRepository(baseUrl);

/**
 * Servicio de productos cableado y listo para usar desde hooks.
 */
export const productService = {
	/**
	 * Obtiene todos los productos.
	 */
	list: () => getProductsUseCase(repo),

	/**
	 * Obtiene el detalle de un producto por ID.
	 */
	getById: (id: string) => getProductDetailUseCase(repo, id),
};
