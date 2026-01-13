import type { ReactNode } from 'react';
import { Header } from '@/presentation/components/organisms';
import { Breadcrumbs } from '@/presentation/components/molecules';
import clsx from 'clsx';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
	children: ReactNode;
	breadcrumbLabel?: string;
	variant?: 'default' | 'detail';
}

export function MainLayout({ children, breadcrumbLabel, variant = 'default' }: MainLayoutProps) {
	const isDetail = Boolean(breadcrumbLabel) || variant === 'detail';

	return (
		<div className={clsx(styles.layout, isDetail && styles.layoutWhite)}>
			<Header />
			<div className={styles.container}>
				<Breadcrumbs currentLabel={breadcrumbLabel} />
				<main className={styles.main}>{children}</main>
			</div>
		</div>
	);
}
