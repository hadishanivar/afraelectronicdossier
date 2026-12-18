import { useState } from 'react';
import {
	AppBar,
	IconButton,
	Box,
	Avatar,
	Typography,
	Toolbar,
	Tooltip,
	Menu,
	MenuItem,
	Chip,
	ListItemIcon,
	ListItemText,
	useMediaQuery,
	useTheme,
} from '@mui/material';
import {
	LightMode,
	DarkMode,
	Logout,
	Apps,
	ArrowForward,
} from '@mui/icons-material';
import AppIcon from '../maple-white.png';
import { useLogout, useAuthState } from '../services/auth/AuthenticationSystem';
import { useColorScheme } from './Theme';
import { useLocation, useNavigate } from 'react-router-dom';
import appData from '../data/app.json';

const roleLabels = {
	SuperAdmin: 'مدیر سیستم',
	Admin: 'مدیر',
	Doctor: 'پزشک',
	Secretary: 'منشی',
};

const AppHeader = ({ menu }) => {
	const commenceLogout = useLogout();
	const [isDark, toggleColorScheme] = useColorScheme();
	const { role } = useAuthState();
	const [menuAnchor, setMenuAnchor] = useState(null);
	const [userAnchor, setUserAnchor] = useState(null);
	const menuOpen = Boolean(menuAnchor);
	const userOpen = Boolean(userAnchor);
	const navigate = useNavigate();
	const location = useLocation();
	const theme = useTheme();
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

	const handleOpenMenu = e => setMenuAnchor(e.currentTarget);
	const handleCloseMenu = () => setMenuAnchor(null);
	const handleOpenUser = e => setUserAnchor(e.currentTarget);
	const handleCloseUser = () => setUserAnchor(null);

	const goTo = href => {
		navigate(href);
		handleCloseMenu();
		handleCloseUser();
	};

	const logout = () => {
		commenceLogout().then(() => {
			navigate('/');
		});
	};

	const isActive = href =>
		href === '/'
			? location.pathname === '/'
			: location.pathname.startsWith(href);

	return (
		<AppBar position='sticky' className='print_hide'>
			<Toolbar
				disableGutters
				sx={{
					px: { xs: 1.5, sm: 2.5 },
					gap: 1,
					minHeight: { xs: 56, sm: 64 },
				}}>
				{/* Back (RTL: arrow points right) */}
				{location.pathname !== '/' && (
					<Tooltip title='بازگشت' arrow>
						<IconButton
							aria-label='بازگشت'
							onClick={() => navigate(-1)}
							sx={{
								color: 'white',
								bgcolor: 'rgba(255, 255, 255, 0.1)',
								'&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' },
							}}>
							<ArrowForward />
						</IconButton>
					</Tooltip>
				)}

				{/* Brand */}
				<Box
					onClick={() => goTo('/')}
					sx={{
						display: 'flex',
						alignItems: 'center',
						gap: 1.25,
						cursor: 'pointer',
						userSelect: 'none',
						mr: 0.5,
					}}>
					<Avatar
						src={AppIcon}
						alt={appData.fav_alt}
						sx={{
							width: 38,
							height: 38,
							bgcolor: 'rgba(255, 255, 255, 0.16)',
							border: '1px solid rgba(255, 255, 255, 0.25)',
						}}
					/>
					<Typography
						variant='h6'
						noWrap
						sx={{
							fontWeight: 800,
							fontSize: { xs: '1rem', sm: '1.1rem' },
							display: { xs: 'none', sm: 'block' },
							whiteSpace: 'nowrap',
						}}>
						{appData.app_name}
					</Typography>
				</Box>

				{/* Desktop navigation — scrolls instead of clipping on
				    narrow desktop widths */}
				<Box
					sx={{
						display: { xs: 'none', md: 'flex' },
						flexGrow: 1,
						minWidth: 0,
						gap: 0.5,
						justifyContent: 'center',
						alignItems: 'center',
						overflowX: 'auto',
						scrollbarWidth: 'none',
						'&::-webkit-scrollbar': { display: 'none' },
					 py: 0.5,
					}}>
					{menu?.map(item => {
						const active = isActive(item.href);
						const Icon = item.icon;
						return (
							<Tooltip key={item.href} title={item.title} arrow>
								<Box
									component='button'
									type='button'
									onClick={() => goTo(item.href)}
									sx={{
										display: 'flex',
										alignItems: 'center',
										gap: 0.6,
										border: 'none',
										flexShrink: 0,
										bgcolor: active
											? 'rgba(255, 255, 255, 0.2)'
											: 'transparent',
										color: 'white',
										fontFamily: 'inherit',
										fontSize: '0.875rem',
										fontWeight: active ? 800 : 500,
										padding: '7px 12px',
										borderRadius: 999,
										cursor: 'pointer',
										whiteSpace: 'nowrap',
										transition: 'background-color .15s',
										'&:hover': {
											bgcolor: active
												? 'rgba(255, 255, 255, 0.24)'
												: 'rgba(255, 255, 255, 0.12)',
										},
									}}>
									{Icon && <Icon sx={{ fontSize: 18 }} />}
									{item.title}
								</Box>
							</Tooltip>
						);
					})}
				</Box>

				{/* Spacer for mobile (nav hidden) */}
				<Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

				{/* Role chip */}
				<Chip
					size='small'
					variant='outlined'
					label={roleLabels[role] || role}
					sx={{
						display: { xs: 'none', xl: 'flex' },
						color: 'white',
						borderColor: 'rgba(255, 255, 255, 0.4)',
						bgcolor: 'rgba(255, 255, 255, 0.08)',
						fontWeight: 700,
						flexShrink: 0,
					}}
				/>

				{/* Actions */}
				<Box sx={{ display: 'flex', gap: 0.25, alignItems: 'center' }}>
					{!isDesktop && (
						<Tooltip title='منو' arrow>
							<IconButton
								onClick={handleOpenMenu}
								sx={{ color: 'white' }}>
								<Apps />
							</IconButton>
						</Tooltip>
					)}
					<Tooltip title={isDark ? 'حالت روشن' : 'حالت تاریک'} arrow>
						<IconButton
							onClick={toggleColorScheme}
							sx={{ color: 'white' }}>
							{!isDark ? <DarkMode /> : <LightMode />}
						</IconButton>
					</Tooltip>
					<Tooltip title='حساب کاربری' arrow>
						<IconButton
							onClick={handleOpenUser}
							sx={{
								color: 'white',
								p: 0.75,
								ml: 0.25,
							}}>
							<Avatar
								sx={{
									width: 32,
									height: 32,
									bgcolor: 'rgba(255, 255, 255, 0.22)',
									fontSize: '0.9rem',
									fontWeight: 800,
								}}>
								{(roleLabels[role] || role || '؟').charAt(0)}
							</Avatar>
						</IconButton>
					</Tooltip>
				</Box>

				{/* Mobile navigation menu */}
				<Menu
					open={menuOpen}
					anchorEl={menuAnchor}
					onClose={handleCloseMenu}
					slotProps={{ paper: { sx: { minWidth: 220 } } }}>
					{menu?.map(item => {
						const active = isActive(item.href);
						const Icon = item.icon;
						return (
							<MenuItem
								key={item.href}
								selected={active}
								onClick={() => goTo(item.href)}>
								{Icon && (
									<ListIconWrapper>
										<Icon fontSize='small' />
									</ListIconWrapper>
								)}
								<ListItemText>{item.title}</ListItemText>
							</MenuItem>
						);
					})}
				</Menu>

				{/* User menu */}
				<Menu
					open={userOpen}
					anchorEl={userAnchor}
					onClose={handleCloseUser}
					slotProps={{ paper: { sx: { minWidth: 200 } } }}>
					<MenuItem disabled sx={{ opacity: 1 }}>
						<ListItemText
							primary={roleLabels[role] || role}
							secondary='حساب کاربری'
							primaryTypographyProps={{ fontWeight: 800 }}
						/>
					</MenuItem>
					<MenuItem onClick={logout} sx={{ color: 'error.main' }}>
						<ListItemIcon>
							<Logout fontSize='small' />
						</ListItemIcon>
						<ListItemText>خروج از حساب</ListItemText>
					</MenuItem>
				</Menu>
			</Toolbar>
		</AppBar>
	);
};

const ListIconWrapper = ({ children }) => (
	<Box
		component='span'
		sx={{ display: 'inline-flex', mr: 1, color: 'text.secondary' }}>
		{children}
	</Box>
);

export default AppHeader;
