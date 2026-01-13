import { z } from 'zod';
import type { Product } from '@/domain/product';

/**
 * Esquema Zod que refleja exactamente la respuesta del API.
 * Campos del API:
 * - binomialName → scientificName
 * - price (number) → price.value + currency
 * - imgUrl → imageUrl
 * - wateringsPerWeek → care.wateringPerWeek
 * - fertilizerType → care.fertilizerType
 * - heightInCm → no usado en dominio
 */
export const ProductDTOSchema = z.object({
	id: z.string(),
	name: z.string(),
	binomialName: z.string(),
	price: z.number(),
	imgUrl: z.string().url(),
	wateringsPerWeek: z.number().int().min(0),
	fertilizerType: z.string(),
	heightInCm: z.number(),
});

export type ProductDTO = z.infer<typeof ProductDTOSchema>;

/**
 * Esquema para la respuesta del listado de productos.
 */
export const ProductListResponseSchema = z.array(ProductDTOSchema);

/**
 * Mapea un DTO del API a la entidad de dominio Product.
 * Transforma la estructura plana del API a la estructura anidada del dominio.
 */
export function mapToDomain(dto: ProductDTO): Product {
	return {
		id: dto.id,
		name: dto.name,
		scientificName: dto.binomialName,
		price: {
			value: dto.price,
			currency: 'EUR',
		},
		imageUrl: dto.imgUrl,
		care: {
			wateringPerWeek: dto.wateringsPerWeek,
			fertilizerType: dto.fertilizerType,
		},
	};
}
