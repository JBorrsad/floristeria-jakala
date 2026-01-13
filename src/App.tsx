import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage, DetailPage } from '@/presentation/pages';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/product/:id" element={<DetailPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
