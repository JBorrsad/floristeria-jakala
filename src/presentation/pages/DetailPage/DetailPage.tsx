import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout, Text } from '@/presentation/components';
import { useProductDetail } from '@/presentation/hooks';
import { formatPrice } from '@/domain/product';
import styles from './DetailPage.module.css';

export function DetailPage() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { data: product, isLoading, error } = useProductDetail(id ?? '');

	if (isLoading) {
		return (
			<MainLayout>
				<div className={styles.loading}>Cargando producto...</div>
			</MainLayout>
		);
	}

	if (error || !product) {
		return (
			<MainLayout>
				<div className={styles.error}>
					<Text variant="h3">Producto no encontrado</Text>
					<button onClick={() => navigate('/')} className={styles.backButton}>
						Volver al inicio
					</button>
				</div>
			</MainLayout>
		);
	}

	const wateringText =
		product.care.wateringPerWeek === 1
			? '1 vez por semana'
			: `${product.care.wateringPerWeek} veces por semana`;

	const fertilizerText = getFertilizerText(product.care.fertilizerType);

	return (
		<MainLayout breadcrumbLabel={product.name}>
			<div className={styles.container}>
				<div className={styles.imageContainer}>
					<img
						src={product.imageUrl}
						alt={product.name}
						className={styles.image}
					/>
				</div>
				<div className={styles.details}>
					<Text variant="h1" className={styles.name}>
						{product.name}
					</Text>
					<Text variant="body" color="secondary" className={styles.scientificName}>
						{product.scientificName}
					</Text>
					<Text variant="h3" className={styles.price}>
						{formatPrice(product.price)}
					</Text>

					<div className={styles.careInfo}>
						<div className={styles.careItem}>
							<Text variant="body" color="secondary">· Regar {wateringText}</Text>
						</div>
						<div className={styles.careItem}>
							<Text variant="body" color="secondary">· Fertilizar con {fertilizerText}</Text>
						</div>
					</div>

					<button className={styles.addToCart}>Añadir al carrito</button>
				</div>
			</div>
		</MainLayout>
	);
}

function getFertilizerText(type: string): string {
	const fertilizerMap: Record<string, string> = {
		nitrogen: 'nitrógeno',
		phosphorus: 'fósforo',
		potassium: 'potasio',
	};
	return fertilizerMap[type] ?? type;
}
