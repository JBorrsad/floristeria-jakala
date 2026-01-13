import { useQuery } from '@tanstack/react-query';
import { productService } from '@/presentation/app';

/**
 * Query key factory para el detalle de producto.
 * Permite invalidación específica por ID.
 */
export const productDetailQueryKey = (id: string) => ['product', id] as const;

/**
 * Hook para obtener el detalle de un producto.
 * Usa el servicio cableado de presentation.
 *
 * @param id - ID del producto a obtener
 * @returns Query result con producto, estado de carga y error
 */
export function useProductDetail(id: string) {
	return useQuery({
		queryKey: productDetailQueryKey(id),
		queryFn: () => productService.getById(id),
		enabled: Boolean(id),
	});
}
