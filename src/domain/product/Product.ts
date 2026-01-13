export interface Product {
	id: string;
	name: string;
	scientificName: string;
	price: {
		value: number;
		currency: string;
	};
	imageUrl: string;
	care: {
		wateringPerWeek: number;
		fertilizerType: string;
	};
}

/**
 * Formatea un precio en euros con el formato español.
 * Ejemplo: 4.95 → "4,95 €"
 *
 * @param price - Objeto con value y currency del producto
 * @returns Precio formateado como string
 */
export function formatPrice(price: Product['price']): string {
	return new Intl.NumberFormat('es-ES', {
		style: 'currency',
		currency: price.currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(price.value);
}
