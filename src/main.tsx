import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryProvider } from '@/presentation/providers'
import App from './App.tsx'
import '@/presentation/styles/reset.css'
import '@/presentation/styles/variables.css'

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<QueryProvider>
			<App />
		</QueryProvider>
	</StrictMode>,
)
