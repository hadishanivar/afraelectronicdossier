import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { vi } from 'vitest';

// Mock axios so page-effect fetches resolve instantly with empty lists
// instead of hitting the network inside jsdom.
vi.mock('axios', () => {
	const empty = { status: 200, data: { data: [], token: 't', role: 'SuperAdmin' } };
	const api = {
		get: vi.fn().mockResolvedValue(empty),
		post: vi.fn().mockResolvedValue(empty),
		put: vi.fn().mockResolvedValue(empty),
		patch: vi.fn().mockResolvedValue(empty),
		delete: vi.fn().mockResolvedValue(empty),
		defaults: { baseURL: '' },
		interceptors: {
			request: { use: vi.fn() },
			response: { use: vi.fn() },
		},
	};
	return { default: api };
});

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
import ViewReportChart from '../pages/ViewReportChart';
import NewAttachment from '../pages/NewAttachment';
import ErrorPage from '../pages/ErrorPage';
import AppHeader from '../components/AppHeader';
import SearchBox from '../components/SearchBox';
import SearchByDate from '../components/SearchByDate';
import { searchDateData } from '../services/data/dateSearch';

const tick = () => new Promise(r => setTimeout(r, 40));

const renderRoute = async (path, pattern, element) => {
	render(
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
	await tick();
};

describe('every page renders without crashing', () => {
	beforeEach(() => {
		sessionStorage.clear();
		sessionStorage.setItem('token', 'dummy-token');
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
			'/storage/report/view',
			'/storage/report/view',
			<ViewReportChart key='vrc' />,
		],
		[
			'/attachment/1/image',
			'/attachment/:id/:type',
			<NewAttachment key='na' />,
		],
	];

	it.each(pages)('renders %s', async (path, pattern, element) => {
		await renderRoute(path, pattern, element);
		// no assertion needed: any render/effect crash fails the test
	});

	it('renders ErrorPage', async () => {
		await renderRoute('/broken', '*', <ErrorPage />);
	});

	it('renders AppHeader with a menu', async () => {
		await renderRoute('/', '*', (
			<AppHeader
				menu={[
					{ title: 'صفحه اصلی', href: '/' },
					{ title: 'بیماران', href: '/patients' },
				]}
			/>
		));
		expect(screen.getByText('بیماران')).toBeInTheDocument();
	});

	it('renders SearchBox open', async () => {
		await renderRoute('/', '*', (
			<SearchBox
				open={true}
				onClose={vi.fn()}
				onCommit={vi.fn()}
				search=''
				onChange={vi.fn()}
				content='جستجو'
			/>
		));
		expect(screen.getAllByText('جستجو').length).toBeGreaterThan(0);
	});

	it('renders SearchByDate open', async () => {
		await renderRoute('/', '*', (
			<SearchByDate
				open={true}
				onClose={vi.fn()}
				onSubmit={vi.fn()}
				dateData={searchDateData}
				dateDispatch={vi.fn()}
			/>
		));
	});
});
