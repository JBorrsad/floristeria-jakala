import { ProductCard } from '@/presentation/components/molecules';
import type { Product } from '@/domain/product';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
	products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
	if (products.length === 0) {
		return (
			<div className={styles.empty}>
				<p>No se encontraron productos</p>
			</div>
		);
	}

	return (
		<div className={styles.grid}>
			{products.map((product) => (
				<ProductCard key={product.id} product={product} />
			))}
		</div>
	);
}
