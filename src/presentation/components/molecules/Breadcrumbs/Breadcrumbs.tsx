import { Link, useLocation } from 'react-router-dom';
import { Icon, Text } from '@/presentation/components/atoms';
import styles from './Breadcrumbs.module.css';

interface BreadcrumbItem {
	label: string;
	path?: string;
}

interface BreadcrumbsProps {
	items?: BreadcrumbItem[];
	currentLabel?: string;
}

export function Breadcrumbs({ items = [], currentLabel }: BreadcrumbsProps) {
	const location = useLocation();
	const isHome = location.pathname === '/';

	// Si estamos en home, no mostrar breadcrumbs
	if (isHome) {
		return null;
	}

	const breadcrumbItems: BreadcrumbItem[] = [
		{ label: 'Inicio', path: '/' },
		...items,
	];

	if (currentLabel) {
		breadcrumbItems.push({ label: currentLabel });
	}

	return (
		<nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
			<ol className={styles.list}>
				{breadcrumbItems.map((item, index) => {
					const isLast = index === breadcrumbItems.length - 1;

					return (
						<li key={item.label} className={styles.item}>
							{!isLast && item.path ? (
								<>
									<Link to={item.path} className={styles.link}>
										<Text variant="body-sm" color="secondary">
											{item.label}
										</Text>
									</Link>
									<Icon name="chevron-right" size="sm" className={styles.separator} />
								</>
							) : (
								<Text variant="body-sm" color="primary" aria-current="page">
									{item.label}
								</Text>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}
