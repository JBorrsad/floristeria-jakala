import type { Product, ProductRepository } from '@/domain/product';
import {
	ProductDTOSchema,
	ProductListResponseSchema,
	mapToDomain,
} from './ProductDTO';

/**
 * Implementación HTTP del repositorio de productos.
 * Recibe la URL base por constructor para evitar hardcodes.
 */
export class HttpProductRepository implements ProductRepository {
	constructor(private readonly baseUrl: string) {}

	async getAll(): Promise<Product[]> {
		const response = await fetch(`${this.baseUrl}/api/v1/product`);

		if (!response.ok) {
			throw new Error(
				`Error al obtener productos: ${response.status} ${response.statusText}`
			);
		}

		const data: unknown = await response.json();

		// Validar estructura con Zod
		const parseResult = ProductListResponseSchema.safeParse(data);

		if (!parseResult.success) {
			throw new Error(
				`Error de validación en respuesta del API: ${parseResult.error.message}`
			);
		}

		// Mapear DTOs a entidades de dominio
		return parseResult.data.map(mapToDomain);
	}

	async getById(id: string): Promise<Product> {
		const response = await fetch(`${this.baseUrl}/api/v1/product/${id}`);

		if (!response.ok) {
			if (response.status === 404) {
				throw new Error(`Producto con id "${id}" no encontrado`);
			}
			throw new Error(
				`Error al obtener producto: ${response.status} ${response.statusText}`
			);
		}

		const data: unknown = await response.json();

		// Validar estructura con Zod
		const parseResult = ProductDTOSchema.safeParse(data);

		if (!parseResult.success) {
			throw new Error(
				`Error de validación en respuesta del API: ${parseResult.error.message}`
			);
		}

		// Mapear DTO a entidad de dominio
		return mapToDomain(parseResult.data);
	}
}
