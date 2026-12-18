import {
	Inventory,
	People,
	Warehouse,
	MeetingRoom,
	Settings,
	Queue,
	ChevronLeft,
} from '@mui/icons-material';
import {
	Box,
	Card,
	Fade,
	Grid,
	Typography,
	Avatar,
	useTheme,
	useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from '../services/auth/AuthenticationSystem';
import appData from '../data/app.json';

const tiles = [
	{
		href: '/patients',
		title: 'بیماران',
		desc: 'جستجو، ثبت و مشاهده پرونده اطلاعاتی مراجعین',
		icon: People,
		color: '#00897b',
		roles: ['SuperAdmin', 'Doctor', 'Secretary', 'Admin'],
	},
	{
		href: '/dossiers',
		title: 'پرونده‌ها',
		desc: 'پرونده‌های درمانی فعال و بایگانی‌شده',
		icon: Inventory,
		color: '#1e88e5',
		roles: ['SuperAdmin', 'Doctor', 'Secretary', 'Admin'],
	},
	{
		href: '/dossiers/queue',
		title: 'صف پرونده‌ها',
		desc: 'پرونده‌های در انتظار تشکیل',
		icon: Queue,
		color: '#8e24aa',
		roles: ['SuperAdmin', 'Doctor', 'Secretary', 'Admin'],
	},
	{
		href: '/receptions',
		title: 'مراجعات',
		desc: 'ثبت و پیگیری مراجعات روزانه بیماران',
		icon: MeetingRoom,
		color: '#fb8c00',
		roles: ['SuperAdmin', 'Doctor', 'Secretary', 'Admin'],
	},
	{
		href: '/storage',
		title: 'انبار',
		desc: 'موجودی داروها، تراکنش‌ها و گزارشات',
		icon: Warehouse,
		color: '#6d4c41',
		roles: ['SuperAdmin', 'Doctor'],
	},
	{
		href: '/settings',
		title: 'تنظیمات',
		desc: 'کاربران، ظرفیت پذیرش و پیکربندی سیستم',
		icon: Settings,
		color: '#546e7a',
		roles: ['SuperAdmin', 'Doctor'],
	},
];

const roleLabels = {
	SuperAdmin: 'مدیر سیستم',
	Admin: 'مدیر',
	Doctor: 'پزشک',
	Secretary: 'منشی',
};

const Home = () => {
	const { role } = useAuthState();
	const navigate = useNavigate();
	const theme = useTheme();
	const isDesktop = useMediaQuery(theme.breakpoints.up('sm'));

	const visibleTiles = tiles.filter(t => t.roles.includes(role));

	return (
		<Fade in={true}>
			<Box sx={{ py: 1 }}>
				<Box sx={{ mb: 4 }}>
					<Typography variant='h4' sx={{ fontWeight: 800 }}>
						به {appData.app_name} خوش آمدید
					</Typography>
					<Typography
						variant='body1'
						color='text.secondary'
						sx={{ mt: 1 }}>
						{roleLabels[role] || role
							? `نقش شما: ${roleLabels[role] || role} — برای ورود به بخش‌های مختلف، یکی از کارت‌های زیر را انتخاب کنید.`
							: 'برای ورود به بخش‌های مختلف، یکی از کارت‌های زیر را انتخاب کنید.'}
					</Typography>
				</Box>

				<Grid container spacing={3}>
					{visibleTiles.map(tile => {
						const Icon = tile.icon;
						return (
							<Grid
								key={tile.href}
								size={{ xs: 12, sm: 6, md: 4 }}>
								<Card
									role='button'
									tabIndex={0}
									onClick={() => navigate(tile.href)}
									onKeyDown={e =>
										e.key === 'Enter' && navigate(tile.href)
									}
									sx={{
										p: 2.5,
										cursor: 'pointer',
										display: 'flex',
										alignItems: 'center',
										gap: 2.25,
										bgcolor: 'background.paper',
										borderColor: 'divider',
										transition:
											'transform .18s ease, box-shadow .18s ease, border-color .18s ease',
										'&:hover': {
											transform: isDesktop
												? 'translateY(-4px)'
												: 'none',
											boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12)',
											borderColor: tile.color,
										},
										'&:active': { transform: 'translateY(-1px)' },
									}}>
									<Avatar
										sx={{
											width: 58,
											height: 58,
											bgcolor: `${tile.color}1f`,
											color: tile.color,
										}}>
										<Icon sx={{ fontSize: 30 }} />
									</Avatar>
									<Box sx={{ flexGrow: 1, minWidth: 0 }}>
										<Typography
											variant='h6'
											sx={{ fontSize: 18, fontWeight: 800 }}>
											{tile.title}
										</Typography>
										<Typography
											variant='body2'
											color='text.secondary'
											sx={{ mt: 0.5, lineHeight: 1.7 }}>
											{tile.desc}
										</Typography>
									</Box>
									<ChevronLeft
										sx={{
											color: 'text.disabled',
											fontSize: 28,
											flexShrink: 0,
										}}
									/>
								</Card>
							</Grid>
						);
					})}
				</Grid>
			</Box>
		</Fade>
	);
};

export default Home;
