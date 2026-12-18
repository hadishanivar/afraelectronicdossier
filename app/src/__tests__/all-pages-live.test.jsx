import { render, screen, act, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Theme from '../components/Theme';
import NotificationSystem from '../services/NotificationSystem';
import AuthenticationSystem from '../services/auth/AuthenticationSystem';
import Home from '../pages/Home';
import Patients from '../pages/Patients';
import Dossiers from '../pages/Dossiers';
import DossiersQueue from '../pages/DossiersQueue';
import Receptions from '../pages/Receptions';
import Storage from '../pages/Storage';
import Settings from '../pages/Settings';
import ViewPatient from '../pages/ViewPatient';
import NewPatient from '../pages/NewPatient';
import ViewDossier from '../pages/ViewDossier';
import NewDossier from '../pages/NewDossier';
import ViewReception from '../pages/ViewReception';
import NewReception from '../pages/NewReception';
import NewUser from '../pages/NewUser';
import ShipmentEntry from '../pages/ShipmentEntry';
import StorageReport from '../pages/StorageReport';
import NewAttachment from '../pages/NewAttachment';

const BASE = 'http://127.0.0.1:4000';

// jsdom's XHR never delivers responses for requests initiated inside React
// effects in this environment, while node's fetch works fine everywhere.
// So: transport = fetch, payloads = the REAL backend responses.
vi.mock('axios', () => {
	const request = async (method, url, data, config) => {
		const base = api.defaults?.baseURL || '';
		const res = await fetch(base + url, {
			method,
			headers: {
				'Content-Type': 'application/json',
				...(config?.headers || {}),
			},
			body: data === undefined ? undefined : JSON.stringify(data),
		});
		let body = null;
		try {
			body = await res.json();
		} catch {
			body = null;
		}
		return { status: res.status, data: body, config };
	};
	const api = {
		defaults: { baseURL: '' },
		get: (url, config) => request('GET', url, undefined, config),
		post: (url, data, config) => request('POST', url, data, config),
		put: (url, data, config) => request('PUT', url, data, config),
		patch: (url, data, config) => request('PATCH', url, data, config),
		delete: (url, data, config) => request('DELETE', url, data, config),
		interceptors: {
			request: { use: () => {} },
			response: { use: () => {} },
		},
	};
	return { default: api };
});

// Probe the real backend once at module load; skip the whole suite if it
// is not running (CI, fresh sandbox, ...).
const probe = await fetch(BASE + '/auth', {
	method: 'POST',
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify({ username: 'admin', password: 'admin' }),
})
	.then(async r => (r.ok ? (await r.json()).token : null))
	.catch(() => null);

const settle = () =>
	act(async () => {
		await new Promise(r => setTimeout(r, 500));
	});

const renderRoute = async (path, pattern, element) => {
	const result = render(
		<AuthenticationSystem>
			<Theme>
				<MemoryRouter initialEntries={[path]}>
					<NotificationSystem>
						<Routes>
							<Route path={pattern} element={element} />
						</Routes>
					</NotificationSystem>
				</MemoryRouter>
			</Theme>
		</AuthenticationSystem>
	);
	await settle();
	return result;
};

describe.runIf(probe)('pages against the LIVE backend with seeded data', () => {
	beforeAll(() => {
		axios.defaults.baseURL = BASE;
		// jsdom has no layout engine: a firing ResizeObserver + mocked
		// rects give DataGrid's virtualizer a real viewport so rows render.
		global.ResizeObserver = class {
				constructor(cb) {
					this.cb = cb;
				}
				observe(el) {
					const entry = {
						target: el,
						contentRect: {
							width: 1200,
							height: 800,
							top: 0,
							left: 0,
							x: 0,
							y: 0,
							bottom: 800,
							right: 1200,
						},
						borderBoxSize: [
							{ inlineSize: 1200, blockSize: 800 },
						],
						contentBoxSize: [
							{ inlineSize: 1200, blockSize: 800 },
						],
						devicePixelContentBoxSize: [
							{ inlineSize: 1200, blockSize: 800 },
						],
					};
					queueMicrotask(() => this.cb([entry], this));
				}
				unobserve() {}
				disconnect() {}
			};
		Element.prototype.getBoundingClientRect = () => ({
			x: 0,
			y: 0,
			width: 1200,
			height: 800,
			top: 0,
			left: 0,
			right: 1200,
			bottom: 800,
			toJSON: () => {},
		});
	});

	beforeEach(() => {
		sessionStorage.clear();
		sessionStorage.setItem('token', probe);
		sessionStorage.setItem('role', 'SuperAdmin');
	});

	const pages = [
		['/', '/', <Home key='h' />],
		['/patients', '/patients', <Patients key='p' />],
		['/dossiers', '/dossiers', <Dossiers key='d' />],
		['/dossiers/queue', '/dossiers/queue', <DossiersQueue key='q' />],
		['/receptions', '/receptions', <Receptions key='r' />],
		['/storage', '/storage', <Storage key='s' />],
		['/settings', '/settings', <Settings key='st' />],
		['/patient/1', '/patient/:id', <ViewPatient key='vp' />],
		['/patient/new', '/patient/new', <NewPatient key='np' />],
		['/dossier/1', '/dossier/:id', <ViewDossier key='vd' />],
		['/dossier/new', '/dossier/new', <NewDossier key='nd' />],
		['/reception/1', '/reception/:id', <ViewReception key='vr' />],
		['/reception/new', '/reception/new', <NewReception key='nr' />],
		['/settings/user/new', '/settings/user/new', <NewUser key='nu' />],
		['/storage/entry', '/storage/entry', <ShipmentEntry key='se' />],
		['/storage/report', '/storage/report', <StorageReport key='sr' />],
		[
			'/attachment/1/image',
			'/attachment/:id/:type',
			<NewAttachment key='na' />,
		],
	];

	it.each(pages)('renders %s with real data', async (path, pattern, element) => {
		await renderRoute(path, pattern, element);
	});

	it('patients list shows seeded rows in the grid', async () => {
		const { container } = await renderRoute(
			'/patients',
			'/patients',
			<Patients />
		);
		await waitFor(
			() =>
				expect(
					container.querySelectorAll('.MuiDataGrid-row').length
				).toBeGreaterThan(0),
			{ timeout: 10000 }
		);
		expect(
			screen.getByRole('heading', { name: 'بیماران' })
		).toBeInTheDocument();
	});

	it('view patient shows real seeded patient fields', async () => {
		const { container } = await renderRoute(
			'/patient/1',
			'/patient/:id',
			<ViewPatient />
		);
		await waitFor(
			() =>
				expect(
					container.textContent.includes('مشخصات بیمار')
				).toBe(true),
			{ timeout: 10000 }
		);
	});
});

describe.runIf(!probe)('live backend unavailable', () => {
	it.skip('skipped live integration suite', () => {});
});
