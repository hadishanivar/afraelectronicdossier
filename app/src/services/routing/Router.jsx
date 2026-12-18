import { useMemo } from 'react';
import { Container, Paper } from '@mui/material';
import AppHeader from '../../components/AppHeader';
import ErrorPage from '../../pages/ErrorPage';
import { createHashRouter, Outlet, RouterProvider } from 'react-router-dom';
import { useAuthState } from '../auth/AuthenticationSystem';
import { adminMenu, adminRoutes } from './Admin';
import { userMenu, userRoutes } from './User';
import NotificationSystem from '../NotificationSystem';

const Router = () => {
	const { role } = useAuthState();

	const menu = useMemo(
		() =>
			role === 'SuperAdmin'
				? adminMenu
				: role === 'Doctor'
				? adminMenu
				: role === 'Secretary'
				? userMenu
				: role === 'Admin' && userMenu,
		[]
	);

	const router = useMemo(
		() =>
			createHashRouter([
				{
					path: '/',
					element: (
						<>
							<AppHeader menu={menu} />
							<Container
								maxWidth='lg'
								sx={{
									py: { xs: 2, sm: 3 },
									px: { xs: 2, sm: 3 },
									minHeight: 'calc(100vh - 64px)',
								}}>
								<NotificationSystem>
									<Outlet />
								</NotificationSystem>
							</Container>
						</>
					),
					children:
						role === 'SuperAdmin'
							? adminRoutes
							: role === 'Doctor'
							? adminRoutes
							: role === 'Secretary'
							? userRoutes
							: role === 'Admin' && userRoutes,
					errorElement: <ErrorPage />,
				},
			]),
		[]
	);

	return (
		<Paper
			square
			sx={{
				borderRadius: 0,
				height: '100vh',
				overflow: 'auto',
				bgcolor: 'background.default',
			}}>
			<RouterProvider router={router} />
		</Paper>
	);
};

export default Router;
