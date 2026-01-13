import styles from './Text.module.css';
import clsx from 'clsx';
import type { ReactNode } from 'react';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'body-sm' | 'caption';
type TextColor = 'primary' | 'secondary' | 'muted' | 'accent';

interface TextProps {
	variant?: TextVariant;
	color?: TextColor;
	as?: keyof JSX.IntrinsicElements;
	className?: string;
	children: ReactNode;
}

const defaultElements: Record<TextVariant, keyof JSX.IntrinsicElements> = {
	h1: 'h1',
	h2: 'h2',
	h3: 'h3',
	h4: 'h4',
	body: 'p',
	'body-sm': 'p',
	caption: 'span',
};

export function Text({
	variant = 'body',
	color = 'primary',
	as,
	className,
	children,
}: TextProps) {
	const Component = as ?? defaultElements[variant];

	return (
		<Component
			className={clsx(
				styles.text,
				styles[variant],
				styles[`color-${color}`],
				className
			)}
		>
			{children}
		</Component>
	);
}
