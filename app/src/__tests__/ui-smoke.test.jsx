import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Theme from '../components/Theme';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import AppHeader from '../components/AppHeader';
import Authentication from '../pages/Authentication';
import Home from '../pages/Home';
import AuthenticationSystem from '../services/auth/AuthenticationSystem';

const withProviders = (ui, { route = '/' } = {}) =>
	render(
		<AuthenticationSystem>
			<Theme>
				<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
			</Theme>
		</AuthenticationSystem>
	);

describe('UI smoke tests', () => {
	beforeEach(() => {
		sessionStorage.clear();
	});

	it('renders the login page with brand, fields and submit', () => {
		withProviders(<Authentication />);
		expect(
			screen.getByText(/به سیستم پرونده الکترونیک افرا خوش آمدید|سیستم پرونده الکترونیک افرا/)
		).toBeInTheDocument();
		expect(screen.getByLabelText('نام کاربری')).toBeInTheDocument();
		expect(screen.getByLabelText('رمز عبور')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /ورود به سیستم/ })).toBeInTheDocument();
	});

	it('renders the home dashboard with tiles for SuperAdmin', async () => {
		sessionStorage.setItem('token', 'dummy');
		sessionStorage.setItem('role', 'SuperAdmin');
		withProviders(<Home />);
		expect(
			screen.getByText(/خوش آمدید/)
		).toBeInTheDocument();
		expect(await screen.findByText('بیماران')).toBeInTheDocument();
		expect(await screen.findByText('انبار')).toBeInTheDocument();
		expect(await screen.findByText('تنظیمات')).toBeInTheDocument();
	});

	it('renders the app header with navigation items', () => {
		const menu = [
			{ title: 'صفحه اصلی', href: '/' },
			{ title: 'بیماران', href: '/patients' },
		];
		withProviders(<AppHeader menu={menu} />, { route: '/patients' });
		expect(screen.getByText('سیستم پرونده الکترونیک افرا')).toBeInTheDocument();
		expect(screen.getByText('بیماران')).toBeInTheDocument();
		expect(screen.getByText('صفحه اصلی')).toBeInTheDocument();
	});

	it('renders PageHeader title, subtitle and actions', () => {
		render(
			<Theme>
				<PageHeader
					title='بیماران'
					subtitle='فهرست مراجعین'
					actions={<button type='button'>افزودن</button>}
				/>
			</Theme>
		);
		expect(screen.getByRole('heading', { name: 'بیماران' })).toBeInTheDocument();
		expect(screen.getByText('فهرست مراجعین')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'افزودن' })).toBeInTheDocument();
	});

	it('renders DataTable with DataGrid and rows', () => {
		const { container } = render(
			<Theme>
				<DataTable
					header={[{ field: 'id', headerName: 'شماره', width: 100 }]}
					data={[{ id: 1 }, { id: 2 }]}
				/>
			</Theme>
		);
		expect(container.querySelector('.MuiDataGrid-root')).not.toBeNull();
		expect(screen.getByText('شماره')).toBeInTheDocument();
	});
});
