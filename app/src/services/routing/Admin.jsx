import Home from '../../pages/Home';
import Settings from '../../pages/Settings';
import Dossiers from '../../pages/Dossiers';
import DossiersQueue from '../../pages/DossiersQueue';
import Receptions from '../../pages/Receptions';
import Patients from '../../pages/Patients';
import Storage from '../../pages/Storage';
import ViewPatient from '../../pages/ViewPatient';
import NewPatient from '../../pages/NewPatient';
import NewDossier from '../../pages/NewDossier';
import ViewDossier from '../../pages/ViewDossier';
import ViewReception from '../../pages/ViewReception';
import NewReception from '../../pages/NewReception';
import NewUser from '../../pages/NewUser';
import ShipmentEntry from '../../pages/ShipmentEntry';
import StorageReport from '../../pages/StorageReport';
import NewAttachment from '../../pages/NewAttachment';
import ViewReportChart from '../../pages/ViewReportChart';
import {
	Home as HomeIcon,
	People,
	FolderOpen,
	Queue,
	MeetingRoom,
	Warehouse,
	Settings as SettingsIcon,
} from '@mui/icons-material';

export const adminMenu = [
	{
		title: 'صفحه اصلی',
		href: '/',
		icon: HomeIcon,
	},
	{
		title: 'بیماران',
		href: '/patients',
		icon: People,
	},
	{
		title: 'پرونده ها',
		href: '/dossiers',
		icon: FolderOpen,
	},
	{
		title: 'صف پرونده ها',
		href: '/dossiers/queue',
		icon: Queue,
	},
	{
		title: 'مراجعات',
		href: '/receptions',
		icon: MeetingRoom,
	},
	{
		title: 'انبار',
		href: '/storage',
		icon: Warehouse,
	},
	{
		title: 'تنظیمات',
		href: '/settings',
		icon: SettingsIcon,
	},
];

export const adminRoutes = [
	{
		path: '/',
		element: <Home />,
	},
	{
		path: '/patients',
		element: <Patients />,
	},
	{
		path: '/patient/:id',
		element: <ViewPatient />,
	},
	{
		path: '/patient/new',
		element: <NewPatient />,
	},
	{
		path: '/dossiers',
		element: <Dossiers />,
	},
	{
		path: '/dossiers/queue',
		element: <DossiersQueue />,
	},
	{
		path: '/dossier/:id',
		element: <ViewDossier />,
	},
	{
		path: '/dossier/new',
		element: <NewDossier />,
	},
	{
		path: '/receptions',
		element: <Receptions />,
	},
	{
		path: '/reception/new',
		element: <NewReception />,
	},
	{
		path: '/reception/:id',
		element: <ViewReception />,
	},
	{
		path: '/storage',
		element: <Storage />,
	},
	{
		path: '/storage/report',
		element: <StorageReport />,
	},
	{
		path: '/storage/report/view',
		element: <ViewReportChart />,
	},
	{
		path: '/storage/entry',
		element: <ShipmentEntry />,
	},
	{
		path: '/settings',
		element: <Settings />,
	},
	{
		path: '/settings/user/new',
		element: <NewUser />,
	},
	{
		path: '/attachment/:id/:type',
		element: <NewAttachment />,
	},
];
