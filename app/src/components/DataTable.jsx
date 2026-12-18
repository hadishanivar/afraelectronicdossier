import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { faIR } from '@mui/x-data-grid/locales';

const DataTable = ({
	header = null,
	data = [],
	height = null,
	onRowClick,
	pageSize = 25,
}) => {
	if (!header) return;

	return (
		<Box
			sx={{
				height: height ? height : '68vh',
				width: '100%',
				bgcolor: 'background.paper',
				borderRadius: 3,
				border: '1px solid',
				borderColor: 'divider',
				overflow: 'hidden',
			}}>
			<DataGrid
				onRowClick={e =>
					typeof onRowClick === 'function' && onRowClick(e)
				}
				columns={header}
				rows={data}
				localeText={faIR.components.MuiDataGrid.defaultProps.localeText}
				pageSizeOptions={[10, 25, 50, 100]}
				initialState={{
					pagination: { paginationModel: { pageSize } },
				}}
				disableRowSelectionOnClick
				disableColumnMenu
				density='comfortable'
				checkboxSelection={false}
				sx={{
					border: 'none',
					cursor: onRowClick ? 'pointer' : 'default',
					'& .MuiDataGrid-columnHeaders': {
						bgcolor: 'primary.main',
						color: 'primary.contrastText',
						border: 'none',
					},
					'& .MuiDataGrid-columnHeaderTitle': {
						fontWeight: 800,
						fontSize: '0.875rem',
					},
					'& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within':
						{ outline: 'none' },
					'& .MuiDataGrid-row': {
						borderBottom: '1px solid',
						borderColor: 'divider',
						'&:hover': {
							bgcolor: 'action.hover',
						},
					},
					'& .MuiDataGrid-cell': {
						borderColor: 'divider',
						alignItems: 'center',
					},
					'& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within':
						{ outline: 'none' },
					'& .MuiDataGrid-footerContainer': {
						borderTop: '1px solid',
						borderColor: 'divider',
						bgcolor: 'background.paper',
					},
				}}
			/>
		</Box>
	);
};

export default DataTable;
