import { useQuery } from '@tanstack/react-query';
import { productService } from '@/presentation/app';

/**
 * Query key para el listado de productos.
 * Exportada para permitir invalidación manual si es necesario.
 */
export const PRODUCTS_QUERY_KEY = ['products'] as const;

/**
 * Hook para obtener el listado de productos.
 * Usa el servicio cableado de presentation.
 *
 * @returns Query result con productos, estado de carga y error
 */
export function useProducts() {
	return useQuery({
		queryKey: PRODUCTS_QUERY_KEY,
		queryFn: productService.list,
	});
}
