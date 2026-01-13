import type { Product } from './Product';

/**
 * Normaliza un texto para búsqueda:
 * - Convierte a minúsculas
 * - Elimina acentos/diacríticos
 */
function normalizeForSearch(text: string): string {
	return text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '');
}

/**
 * Filtra productos por término de búsqueda.
 * Busca coincidencias en name y scientificName.
 * La búsqueda es insensible a mayúsculas/minúsculas y acentos.
 *
 * @param products - Lista de productos a filtrar
 * @param term - Término de búsqueda
 * @returns Productos que coinciden con el término
 */
export function filterProductsByTerm(
	products: Product[],
	term: string
): Product[] {
	const normalizedTerm = normalizeForSearch(term.trim());

	if (normalizedTerm === '') {
		return products;
	}

	return products.filter((product) => {
		const normalizedName = normalizeForSearch(product.name);
		const normalizedScientificName = normalizeForSearch(product.scientificName);

		return (
			normalizedName.includes(normalizedTerm) ||
			normalizedScientificName.includes(normalizedTerm)
		);
	});
}
