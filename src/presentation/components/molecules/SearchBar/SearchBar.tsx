import { useState, useCallback, type ChangeEvent } from 'react';
import { Icon } from '@/presentation/components/atoms';
import styles from './SearchBar.module.css';

interface SearchBarProps {
	placeholder?: string;
	onSearch: (term: string) => void;
	initialValue?: string;
}

export function SearchBar({
	placeholder = 'Busca en nuestra tienda',
	onSearch,
	initialValue = '',
}: SearchBarProps) {
	const [value, setValue] = useState(initialValue);

	const handleChange = useCallback(
		(e: ChangeEvent<HTMLInputElement>) => {
			const newValue = e.target.value;
			setValue(newValue);
			onSearch(newValue);
		},
		[onSearch]
	);

	return (
		<div className={styles.searchBar}>
			<Icon name="search" size="md" className={styles.icon} />
			<input
				type="text"
				value={value}
				onChange={handleChange}
				placeholder={placeholder}
				className={styles.input}
				aria-label={placeholder}
			/>
		</div>
	);
}
