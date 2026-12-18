import { ThemeProvider, createTheme } from '@mui/material';
import {
	useState,
	useMemo,
	useCallback,
	useContext,
	createContext,
} from 'react';

const ThemeContext = createContext();

const Theme = ({ children }) => {
	const [isDark, setIsDark] = useState(
		sessionStorage.getItem('isDark') === 'true'
	);

	const theme = useMemo(
		() =>
			createTheme({
				direction: 'rtl',
				palette: {
					mode: isDark ? 'dark' : 'light',
					primary: {
						main: '#00897b',
						dark: '#00695c',
						light: '#4eb3ab',
						contrastText: '#ffffff',
					},
					secondary: {
						main: '#fb8c00',
						dark: '#e65100',
						light: '#ffb74d',
						contrastText: '#ffffff',
					},
					success: { main: '#2e7d32' },
					error: { main: '#d32f2f' },
					warning: { main: '#ed6c02' },
					info: { main: '#0288d1' },
					background: isDark
						? { default: '#10161a', paper: '#182126' }
						: { default: '#f4f7f7', paper: '#ffffff' },
					divider: isDark
						? 'rgba(255, 255, 255, 0.12)'
						: 'rgba(0, 0, 0, 0.08)',
				},
				shape: { borderRadius: 10 },
				typography: {
					fontFamily: "'Yekan Bakh FaNum', Vazirmatn, Tahoma, sans-serif",
					h4: { fontWeight: 800, letterSpacing: 0 },
					h5: { fontWeight: 700, letterSpacing: 0 },
					h6: { fontWeight: 700, letterSpacing: 0 },
					subtitle1: { fontWeight: 600 },
					subtitle2: { fontWeight: 600 },
					button: { fontWeight: 600, letterSpacing: 0 },
				},
				components: {
					MuiCssBaseline: {
						styleOverrides: {
							body: {
								backgroundColor: isDark ? '#10161a' : '#f4f7f7',
							},
						},
					},
					MuiButton: {
						defaultProps: { disableElevation: true },
						styleOverrides: {
							root: {
								textTransform: 'none',
								borderRadius: 8,
								paddingInline: 14,
							},
						},
					},
					MuiButtonGroup: {
						styleOverrides: {
							root: { gap: 1 },
						},
					},
					MuiAppBar: {
						defaultProps: { elevation: 0 },
						styleOverrides: {
							root: {
								backgroundImage:
									'linear-gradient(180deg, #00897b 0%, #00695c 100%)',
								borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
							},
						},
					},
					MuiCard: {
						styleOverrides: {
							root: {
								borderRadius: 16,
								border: '1px solid transparent',
							},
						},
					},
					MuiPaper: {
						styleOverrides: {
							root: { backgroundImage: 'none' },
						},
					},
					MuiOutlinedInput: {
						styleOverrides: {
							root: {
								borderRadius: 8,
							},
						},
					},
					MuiDialog: {
						styleOverrides: {
							paper: { borderRadius: 16 },
						},
					},
					MuiMenu: {
						styleOverrides: {
							paper: { borderRadius: 10, marginTop: 8 },
						},
					},
					MuiMenuItem: {
						styleOverrides: {
							root: { borderRadius: 8, marginInline: 6, minHeight: 40 },
						},
					},
					MuiTooltip: {
						defaultProps: { arrow: true },
					},
					MuiChip: {
						styleOverrides: {
							root: { fontWeight: 600 },
						},
					},
					MuiAlert: {
						styleOverrides: {
							root: { borderRadius: 10, fontWeight: 500 },
						},
					},
					MuiTableCell: {
						styleOverrides: {
							head: { fontWeight: 700 },
						},
					},
				},
			}),
		[isDark]
	);

	const toggleColorMode = useCallback(() => {
		setIsDark(prev => {
			const next = !prev;
			sessionStorage.setItem('isDark', String(next));
			return next;
		});
	}, []);

	return (
		<ThemeContext.Provider value={[isDark, toggleColorMode]}>
			<ThemeProvider theme={theme}>{children}</ThemeProvider>
		</ThemeContext.Provider>
	);
};

export default Theme;

export const useColorScheme = () => useContext(ThemeContext);
