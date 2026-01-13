import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export function Header() {
	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<Link to="/" className={styles.logo} aria-label="Dulces Pétalos - Ir al inicio">
					<img
						src="/logo.svg"
						alt="Dulces Pétalos"
						className={styles.logoIcon}
					/>
				</Link>
			</div>
		</header>
	);
}
