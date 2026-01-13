import { Link } from 'react-router-dom';
import { Text } from '@/presentation/components/atoms';
import { formatPrice } from '@/domain/product';
import type { Product } from '@/domain/product';
import styles from './ProductCard.module.css';

interface ProductCardProps {
	product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
	return (
		<Link to={`/product/${product.id}`} className={styles.card}>
			<div className={styles.header}>
				<Text variant="h4" className={styles.name}>
					{product.name}
				</Text>
				<Text variant="body-sm" color="secondary" className={styles.scientificName}>
					{product.scientificName}
				</Text>
			</div>
			<div className={styles.imageContainer}>
				<img
					src={product.imageUrl}
					alt={product.name}
					className={styles.image}
					loading="lazy"
				/>
				<span className={styles.price}>{formatPrice(product.price)}</span>
				<span className={styles.arrow}>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M7 17L17 7" />
						<path d="M7 7h10v10" />
					</svg>
				</span>
			</div>
		</Link>
	);
}
