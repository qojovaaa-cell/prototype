import { Box, IconButton, InputAdornment, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { DataGrid, type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid';
import { Eye, Search, Edit, Copy, BarChart, List, UserPlus, Tag, CircleQuestionMarkIcon, PiIcon, X } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button, TextField } from '@/lib/mui';
import { ColumnButton, MergedTableProps } from './type';
import { getDefaultProps, theme } from './utils';

const Table = (props: MergedTableProps) => {
  const {
    data,
    alias,
    hiddenCols,
    customCellStyles,
    draggableCols,
    customColumnsDefs,
    columnButtons,
    columnButtonFunctions,
    enableAdjustGridSize,
    tableButtons,
    tableButtonFunctions,
    pageSize,
    pageSizeOptions
  } = getDefaultProps(props);

  const [searchText, setSearchText] = useState('');

  const getColumnButtons = () => {
    const columnActionButtons: ColumnButton[] = [];
    if (!columnButtons || !columnButtonFunctions) return columnActionButtons;

    if (columnButtons.includes('info') && columnButtonFunctions.info) columnActionButtons.push({ icon: <Eye size={12} />, label: 'Info', onClick: columnButtonFunctions.info });
    if (columnButtons.includes('edit') && columnButtonFunctions.edit) columnActionButtons.push({ icon: <Edit size={12} />, label: 'Edit', onClick: columnButtonFunctions.edit });
    if (columnButtons.includes('del') && columnButtonFunctions.del) columnActionButtons.push({ icon: <X size={12} />, label: 'Delete', onClick: columnButtonFunctions.del });
    if (columnButtons.includes('copy') && columnButtonFunctions.copy) columnActionButtons.push({ icon: <Copy size={12} />, label: 'Copy', onClick: columnButtonFunctions.copy });
    if (columnButtons.includes('graph') && columnButtonFunctions.graph) columnActionButtons.push({ icon: <BarChart size={12} />, label: 'Graph', onClick: columnButtonFunctions.graph });
    if (columnButtons.includes('list') && columnButtonFunctions.list) columnActionButtons.push({ icon: <List size={12} />, label: 'List', onClick: columnButtonFunctions.list });
    if (columnButtons.includes('list2') && columnButtonFunctions.list2) columnActionButtons.push({ icon: <List size={12} />, label: 'List 2', onClick: columnButtonFunctions.list2 });
    if (columnButtons.includes('assign') && columnButtonFunctions.assign) columnActionButtons.push({ icon: <UserPlus size={12} />, label: 'Assign', onClick: columnButtonFunctions.assign });
    if (columnButtons.includes('labels') && columnButtonFunctions.labels) columnActionButtons.push({ icon: <Tag size={12} />, label: 'Labels', onClick: columnButtonFunctions.labels });
    if (columnButtons.includes('icons') && columnButtonFunctions.icons) columnActionButtons.push({ icon: <PiIcon size={12} />, label: 'Icons', onClick: columnButtonFunctions.icons });
    if (columnButtons.includes('aCustom') && columnButtonFunctions.aCustom) columnActionButtons.push({ icon: <CircleQuestionMarkIcon size={12} />, label: 'Custom', onClick: columnButtonFunctions.aCustom });

    return columnActionButtons;
  }

  const generateColumns = (
    data: any[],
  ): GridColDef[] => {
    if (!data || data.length === 0) return [];

    const allKeys = new Set<string>();
    data.forEach(item => {
      Object.keys(item).forEach(key => allKeys.add(key));
    });

    const columns: GridColDef[] = [];

    allKeys.forEach(key => {
      const customConfig = customColumnsDefs?.[key];

      if (hiddenCols?.includes(key)) return;

      const sampleValue = data.find(item => item[key] !== null && item[key] !== undefined)?.[key];
      const column: GridColDef = {
        field: key,
        headerName: alias ? alias[key] || formatHeaderName(key) : formatHeaderName(key),
        width: customConfig?.minWidth || 150,
        flex: key === 'id' ? 0 : 1,
      };

      if (customConfig?.renderCell) {
        column.renderCell = customConfig.renderCell;
      } else {
        // Apply default formatters based on data type
        const formatter = getDefaultFormatter(sampleValue);
        if (formatter.renderCell) {
          column.renderCell = formatter.renderCell;
        }
        if (formatter.valueFormatter) {
          column.valueFormatter = formatter.valueFormatter;
        }
      }

      if (customConfig?.valueFormatter) {
        column.valueFormatter = customConfig.valueFormatter;
      }

      columns.push(column);
    });
    return columns;
  };

  const formatHeaderName = (key: string): string => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/_/g, ' ');
  };

  const getDefaultFormatter = (sampleValue: any) => {
    if (typeof sampleValue === 'boolean') {
      return {
        renderCell: (params: GridRenderCellParams) => (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%'
            }}
          >
            <Box
              sx={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: params.value ? '#4caf50' : '#e0e0e0',
                position: 'relative',
              }}
            />
          </Box>
        )
      };
    }

    if (typeof sampleValue === 'number' && sampleValue > 1000000000) {
      return {
        valueFormatter: (value: number) => {
          try {
            return new Date(value).toLocaleDateString();
          } catch {
            return String(value);
          }
        }
      };
    }

    if (typeof sampleValue === 'string' && sampleValue.includes('T') && sampleValue.includes(':')) {
      return {
        valueFormatter: (value: string) => {
          try {
            return new Date(value).toLocaleDateString();
          } catch {
            return value;
          }
        }
      };
    }

    return {};
  };

  const actionsColumnConfig = (): GridColDef => {
    const columnActionButtons = getColumnButtons();
    return {
      field: 'actionButtons',
      headerName: 'ACTIONS',
      width: customColumnsDefs?.actionButtons?.minWidth || 150,
      sortable: false,
      filterable: false,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Box
            className="flex text-white"
            sx={{
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
            {columnActionButtons.map((button: ColumnButton, index: number) => {
              const { icon, onClick, label } = button;
              return (
                <IconButton
                  aria-labelledby={label}
                  key={index}
                  className={`!ml-2 ${label === 'Delete' ? '!bg-red-700' : '!border-white'}`}
                  onClick={() => onClick()}
                  aria-label="view"
                  size="small"
                  sx={{
                    borderRadius: 1,
                    backgroundColor: 'rgba(32, 103, 158, 0.83)',
                    '&:hover': {
                      backgroundColor: 'rgba(1, 51, 90, 1)',
                    }
                  }}
                >
                  {icon}
                </IconButton>
              )
            })}
          </Box>
        )
      }
    };
  }

  const headerTableButtons = useMemo(() => {
    const btns = tableButtons ?? [];
    const ordered = [
      ...btns.filter(b => b !== 'search'),
      ...(btns.includes('search') ? ['search'] : []),
    ];

    return ordered.map((btn) => {
      if (btn === 'search') {
        return (
          <TextField
            key="search"
            placeholder="Quick Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            slotProps={{
              input: {
                className: 'h-8',
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={16} color="#b0b0b0" />
                  </InputAdornment>
                ),
              }
            }}
          />
        );
      }

      const label = btn.charAt(0).toUpperCase() + btn.slice(1);
      const onClick = (tableButtonFunctions as any)?.[btn];

      return (
        <Button key={btn} size="small" onClick={() => onClick?.()}>
          {label}
        </Button>
      );
    });
  }, [tableButtons, tableButtonFunctions, searchText]);

  const columns = useMemo(() => {
    const generatedColumns = generateColumns(data);

    if ((columnButtons || []).length && Object.keys(columnButtonFunctions || {}).length) {
      generatedColumns.push(actionsColumnConfig());
    }
    return generatedColumns.length ? generatedColumns : [{ field: '', headerName: '' }];
  }, [data, columnButtons, columnButtonFunctions]);

  const filteredRows = useMemo(() => {
    if (!searchText) return data;
    return data.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [data, searchText]);

  return (
    <div className="flex flex-col w-full">
      <div className="flex items-center mb-4">
        <div className="flex gap-1 mr-4">
          {headerTableButtons}
        </div>
      </div>

      <ThemeProvider theme={theme}>
        <DataGrid
          scrollbarSize={2}
          showCellVerticalBorder
          showColumnVerticalBorder
          rows={filteredRows}
          columns={columns}
          getRowId={(row) => row.id}
          initialState={{
            pagination: {
              paginationModel: { page: 1, pageSize: pageSize },
            },
          }}
          pageSizeOptions={pageSizeOptions}
          checkboxSelection={false}
          disableRowSelectionOnClick={false}
          rowHeight={40}
          columnHeaderHeight={45}
        />
      </ThemeProvider>
    </div>
  );
};

export default Table;