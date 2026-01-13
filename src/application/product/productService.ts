import type { Product, ProductRepository } from '@/domain/product';

/**
 * Caso de uso: Obtener todos los productos.
 * Recibe el repositorio por parámetro (inversión de dependencias).
 */
export async function getProductsUseCase(
	repo: ProductRepository
): Promise<Product[]> {
	return repo.getAll();
}

/**
 * Caso de uso: Obtener detalle de un producto por ID.
 * Recibe el repositorio por parámetro (inversión de dependencias).
 */
export async function getProductDetailUseCase(
	repo: ProductRepository,
	id: string
): Promise<Product> {
	return repo.getById(id);
}
