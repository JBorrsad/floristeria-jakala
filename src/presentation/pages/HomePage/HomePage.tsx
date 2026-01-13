import { useState, useMemo, useCallback } from 'react';
import { MainLayout, SearchBar, ProductGrid } from '@/presentation/components';
import { useProducts } from '@/presentation/hooks';
import { filterProductsByTerm } from '@/domain/product';
import styles from './HomePage.module.css';

export function HomePage() {
	const [searchTerm, setSearchTerm] = useState('');
	const { data: products, isLoading, error } = useProducts();

	const handleSearch = useCallback((term: string) => {
		setSearchTerm(term);
	}, []);

	const filteredProducts = useMemo(() => {
		if (!products) return [];
		return filterProductsByTerm(products, searchTerm);
	}, [products, searchTerm]);

	if (isLoading) {
		return (
			<MainLayout>
				<div className={styles.loading}>Cargando productos...</div>
			</MainLayout>
		);
	}

	if (error) {
		return (
			<MainLayout>
				<div className={styles.error}>
					Error al cargar los productos. Por favor, inténtalo de nuevo.
				</div>
			</MainLayout>
		);
	}

	return (
		<MainLayout>
			<div className={styles.searchContainer}>
				<SearchBar onSearch={handleSearch} />
			</div>
			<ProductGrid products={filteredProducts} />
		</MainLayout>
	);
}
