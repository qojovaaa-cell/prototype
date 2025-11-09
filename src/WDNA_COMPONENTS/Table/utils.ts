import { createTheme } from "@mui/material/styles";
import { MergedTableProps } from "./type";

export const theme = createTheme({
  palette: {
    mode: 'dark', // Enable dark mode
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#0e1928', // Dark background
      paper: '#1e1e1e', // Dark paper background
    },
    text: {
      primary: '#ffffff', // White text
      secondary: '#b0b0b0', // Light gray text
    },
    DataGrid: {
      bg: '#1e1e1e', // Dark background for the container
      pinnedBg: '#30374b', // Darker blue-gray for pinned sections
      headerBg: '#0e1928', // Very dark blue for headers
    },
  },
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e', // Dark container background
          borderColor: '#30374b', // Dark border color for the entire grid
          color: '#ffffff', // White text
          '& .MuiDataGrid-cell': {
            borderColor: '#30374b', // Dark border color for cells
            color: '#ffffff', // White cell text
          },
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: '#0e1928', // Dark background for column headers
            color: '#ffffff', // White text for column headers
            borderColor: '#30374b', // Dark border for headers
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#0e1928', // Dark background for header container
            borderBottom: '1px solid #30374b',
          },
          '& .MuiDataGrid-row:nth-of-type(odd)': {
            backgroundColor: '#1d212d', // First alternating color
          },
          '& .MuiDataGrid-row:nth-of-type(even)': {
            backgroundColor: '#262c3c', // Second alternating color
          },
          '& .MuiDataGrid-row.Mui-selected': {
            backgroundColor: '#495067', // Dark blue-gray for selected rows
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: '#30374b !important', // Dark hover effect (overrides alternating colors)
          },
          '& .MuiDataGrid-footerContainer': {
            backgroundColor: '#0e1928', // Dark footer
            color: '#ffffff',
            borderTop: '1px solid #30374b',
          },
          '& .MuiTablePagination-root': {
            color: '#ffffff', // White pagination text
          },
          '& .MuiIconButton-root': {
            color: '#ffffff', // White icons
          },
          '& .MuiCheckbox-root': {
            color: '#ffffff', // White checkboxes
          },
          '& .MuiDataGrid-virtualScroller': {
            backgroundColor: '#1e1e1e', // Dark scrollable area
          },
        },
      },
    },
  },
})

export const getDefaultProps = (props: MergedTableProps) => {
  return {
    pageSize: props.pageSize || 10,
    pagaeSizeOptions: props.pageSizeOptions || [20, 30, 40, 50],
    ...props
  }
}