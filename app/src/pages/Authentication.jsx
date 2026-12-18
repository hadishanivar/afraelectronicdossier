import {
	Typography,
	Box,
	Paper,
	Stack,
	Card,
	TextField,
	Button,
	Snackbar,
	Alert,
	IconButton,
	Fade,
	InputAdornment,
	CircularProgress,
	Chip,
} from '@mui/material';
import { useState, useEffect } from 'react';
import {
	LightMode,
	DarkMode,
	AdminPanelSettings,
	Login,
	Person,
	Lock,
	Visibility,
	VisibilityOff,
} from '@mui/icons-material';
import { useLogin } from '../services/auth/AuthenticationSystem';
import { useColorScheme } from '../components/Theme';
import AppIcon from '../maple-white.png';
import appData from '../data/app.json';

const Authentication = () => {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [showAlert, setShowAlert] = useState(false);
	const [errorKind, setErrorKind] = useState(null);
	const [isDark, toggleColorScheme] = useColorScheme();

	const commenceLogin = useLogin();

	const errorMessages = {
		network: 'ارتباط با سرور برقرار نشد. آیا بک‌اند (پورت 4000) در حال اجراست؟',
		invalid: 'نام کاربری یا رمز عبور اشتباه است.',
		incomplete: 'نام کاربری و رمز عبور را کامل وارد کنید.',
		server: 'خطای داخلی سرور. وضعیت دیتابیس را بررسی کنید.',
	};

	useEffect(() => {
		if (!isLoading) return;
		commenceLogin(username, password).then(r => {
			setIsLoading(false);
			if (r !== true) {
				setErrorKind(typeof r === 'string' ? r : null);
				setShowAlert(true);
			}
		});
	}, [isLoading]);

	const handleCloseAlert = (e, r) => r !== 'clickaway' && setShowAlert(false);

	const canSubmit =
		username.trim().length > 0 && password.length > 0 && !isLoading;

	const handleSubmit = e => {
		e.preventDefault();
		if (canSubmit) setIsLoading(true);
	};

	return (
		<Paper
			elevation={0}
			sx={{
				height: '100vh',
				width: '100%',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				borderRadius: 0,
				position: 'relative',
				overflow: 'hidden',
				backgroundImage:
					'radial-gradient(ellipse at 20% 0%, rgba(255,255,255,0.10), transparent 55%), radial-gradient(ellipse at 90% 100%, rgba(0,0,0,0.18), transparent 50%), linear-gradient(160deg, #00695c 0%, #00897b 55%, #004d40 100%)',
			}}>
			<Snackbar
				open={showAlert}
				autoHideDuration={5000}
				onClose={handleCloseAlert}>
				<Alert
					severity='error'
					variant='filled'
					onClose={handleCloseAlert}>
					{errorKind && errorMessages[errorKind]
						? errorMessages[errorKind]
						: 'خطا در اعتبار سنجی. مجددا امتحان کنید.'}
				</Alert>
			</Snackbar>

			<Fade in={true} unmountOnExit>
				<Card
					elevation={10}
					component='form'
					onSubmit={handleSubmit}
					sx={{
						p: { xs: 3, sm: 4 },
						borderRadius: 4,
						width: { xs: '92%', sm: 430 },
						bgcolor: 'background.paper',
					}}>
					{/* Brand */}
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							mb: 3,
						}}>
						<AvatarLike>
							<img
								src={AppIcon}
								alt={appData.fav_alt}
								width={54}
								height={54}
							/>
						</AvatarLike>
						<Typography
							variant='h5'
							sx={{ mt: 2, fontWeight: 800, textAlign: 'center' }}>
							{appData.app_name}
						</Typography>
						<Typography
							variant='body2'
							color='text.secondary'
							sx={{ mt: 0.75 }}>
							برای ادامه وارد حساب کاربری خود شوید
						</Typography>
					</Box>

					<Stack spacing={2}>
						<TextField
							value={username}
							onChange={e => setUsername(e.target.value)}
							size='small'
							type='text'
							label='نام کاربری'
							autoComplete='username'
							autoFocus
							slotProps={{
								input: {
									startAdornment: (
										<InputAdornment position='start'>
											<Person color='action' />
										</InputAdornment>
									),
								},
							}}
						/>
						<TextField
							value={password}
							onChange={e => setPassword(e.target.value)}
							size='small'
							type={showPassword ? 'text' : 'password'}
							label='رمز عبور'
							autoComplete='current-password'
							slotProps={{
								input: {
									startAdornment: (
										<InputAdornment position='start'>
											<Lock color='action' />
										</InputAdornment>
									),
									endAdornment: (
										<InputAdornment position='end'>
											<IconButton
												size='small'
												aria-label='نمایش رمز'
												onClick={() =>
													setShowPassword(v => !v)
												}>
												{showPassword ? (
													<VisibilityOff fontSize='small' />
												) : (
													<Visibility fontSize='small' />
												)}
											</IconButton>
										</InputAdornment>
									),
								},
							}}
						/>
						<Button
							type='submit'
							fullWidth
							size='large'
							startIcon={
								isLoading ? (
									<CircularProgress
										size={18}
										color='inherit'
									/>
								) : (
									<Login />
								)
							}
							disabled={!canSubmit}
							variant='contained'>
							{isLoading ? 'در حال ورود…' : 'ورود به سیستم'}
						</Button>
					</Stack>

					<Box
						sx={{
							mt: 3,
							display: 'flex',
							justifyContent: 'center',
						}}>
						<Chip
							size='small'
							variant='outlined'
							color='primary'
							icon={<AdminPanelSettings />}
							label='سیستم مدیریت پرونده الکترونیک'
						/>
					</Box>
				</Card>
			</Fade>

			<IconButton
				aria-label='تغییر حالت نمایش'
				sx={{
					position: 'fixed',
					left: '2rem',
					bottom: '2rem',
					bgcolor: 'rgba(255, 255, 255, 0.15)',
					color: 'white',
					'&:hover': { bgcolor: 'rgba(255, 255, 255, 0.28)' },
				}}
				onClick={toggleColorScheme}>
				{!isDark ? <DarkMode /> : <LightMode />}
			</IconButton>
		</Paper>
	);
};

// White circle badge holding the app logo
const AvatarLike = ({ children }) => (
	<Box
		sx={{
			width: 84,
			height: 84,
			borderRadius: '50%',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			background:
				'linear-gradient(160deg, #00897b 0%, #00695c 100%)',
			boxShadow: '0 8px 24px rgba(0, 105, 92, 0.35)',
		}}>
		{children}
	</Box>
);

export default Authentication;
