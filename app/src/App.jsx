import axios from 'axios';
import Authentication from './pages/Authentication';
import { useAuthState } from './services/auth/AuthenticationSystem';
import Router from './services/routing/Router';
import { useEffect } from 'react';

function App() {
	const { isAuthenticated } = useAuthState();

	useEffect(() => {
		// dev (vite): same-origin relative URLs -> Vite proxies /auth, /patient,
		// ... to the backend on port 4000 (see vite.config.mjs). No hardcoded
		// host, so the preview URL and localhost both work.
		// built app / local binary: explicit server address from index.html.
		axios.defaults.baseURL = import.meta.env.DEV
			? ''
			: document.querySelector('#afra_app')?.getAttribute('data-server') ||
				'';
	}, []);

	return isAuthenticated ? <Router /> : <Authentication />;
}

export default App;
