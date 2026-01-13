import styles from './Icon.module.css';
import clsx from 'clsx';

export type IconName = 'search' | 'water' | 'chevron-right' | 'flower';

interface IconProps {
	name: IconName;
	size?: 'sm' | 'md' | 'lg';
	className?: string;
	'aria-hidden'?: boolean;
}

const icons: Record<IconName, JSX.Element> = {
	search: (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
			<circle cx="11" cy="11" r="7" />
			<path d="m20 20-4-4" />
		</svg>
	),
	water: (
		<svg viewBox="0 0 24 24" fill="currentColor">
			<path d="M12 2c-5.33 8-8 12-8 15a8 8 0 0 0 16 0c0-3-2.67-7-8-15Z" />
		</svg>
	),
	'chevron-right': (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="m9 18 6-6-6-6" />
		</svg>
	),
	flower: (
		<svg viewBox="0 0 24 24" fill="currentColor">
			<circle cx="12" cy="12" r="3" />
			<path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93a1 1 0 0 0-.75.97v.1c0 .55.45 1 1 1h.1a1 1 0 0 0 .97-.75C16.42 9.6 18.05 8.2 20 8.2a4 4 0 1 1-3.25 6.33 1 1 0 0 0-1.22-.42l-.08.04a1 1 0 0 0-.45 1.34l.04.08a1 1 0 0 0 .42 .42l.08.04a4 4 0 1 1-6.33 3.25 1 1 0 0 0-.42-1.22l-.08-.04a1 1 0 0 0-1.34.45l-.04.08a1 1 0 0 0 .42.42l.08.04A4 4 0 1 1 4 14.75c1.95 0 3.58 1.4 3.93 3.25a1 1 0 0 0 .97.75h.1c.55 0 1-.45 1-1v-.1a1 1 0 0 0-.75-.97C7.6 14.42 6.2 12.8 6.2 10.85a4 4 0 1 1 6.33-3.25 1 1 0 0 0 1.22.42l.08-.04a1 1 0 0 0 .45-1.34l-.04-.08a1 1 0 0 0-.42-.42l-.08-.04A3.97 3.97 0 0 1 12 2Z" />
		</svg>
	),
};

export function Icon({ name, size = 'md', className, 'aria-hidden': ariaHidden = true }: IconProps) {
	return (
		<span
			className={clsx(styles.icon, styles[size], className)}
			aria-hidden={ariaHidden}
		>
			{icons[name]}
		</span>
	);
}
