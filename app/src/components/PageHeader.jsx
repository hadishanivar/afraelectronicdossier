import { Box, Stack, Typography } from '@mui/material';

/**
 * Consistent page title bar: bold heading, optional subtitle
 * (e.g. active search note) and action buttons on the side.
 */
const PageHeader = ({ title, subtitle, actions }) => (
	<Box
		sx={{
			display: 'flex',
			flexDirection: { xs: 'column', sm: 'row' },
			alignItems: { xs: 'flex-start', sm: 'center' },
			justifyContent: 'space-between',
			gap: 2,
			mb: 1,
		}}>
		<Box sx={{ minWidth: 0 }}>
			<Typography
				variant='h4'
				component='h1'
				sx={{ fontWeight: 800, lineHeight: 1.3 }}>
				{title}
			</Typography>
			{subtitle && (
				<Typography
					variant='body2'
					color='text.secondary'
					sx={{ mt: 0.75 }}>
					{subtitle}
				</Typography>
			)}
		</Box>
		{actions && (
			<Stack
				direction='row'
				spacing={1}
				useFlexGap
				sx={{ flexShrink: 0, flexWrap: 'wrap' }}>
				{actions}
			</Stack>
		)}
	</Box>
);

export default PageHeader;
