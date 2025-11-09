import { DataGridProps, GridColDef } from "@mui/x-data-grid";
import { ReactElement } from "react";
export type ColumnButtons =
  'info' |
  'edit' |
  'del' |
  'copy' |
  'graph' |
  'list' |
  'list2' |
  'assign' |
  'labels' |
  'icons' |
  'aCustom';

export type ColumnButtonFunctions = Partial<Record<ColumnButtons, (item?: any) => void>>

export type TableHeaders = 'search' | 'reset' | 'filters' | 'export' | 'add';

export type TableButtonFunctions = Partial<Record<TableHeaders, () => void>>;

export interface TableProps {
  // table data
  data: any[];
  // column header aliases
  alias?: Record<string, string>;
  // columns to be hidden
  hiddenCols?: string[];
  // custom cell styles
  customCellStyles?: Record<string, React.CSSProperties>;
  // custom cell render function
  customCellRender?: (params: any) => React.ReactNode;
  // enable draggable columns
  draggableCols?: boolean;
  // enable grid size adjustment
  enableAdjustGridSize?: boolean;
  // custom column definitions
  // customColumnsDefs?: Record<string, ColDef>;
  customColumnsDefs?: Record<string, any>;
  // table button options
  tableButtons?: TableHeaders[];
  // table button functions
  tableButtonFunctions?: TableButtonFunctions;
  // column button options
  columnButtons?: ColumnButtons[];
  // column button functions
  columnButtonFunctions?: ColumnButtonFunctions;
  pageSize?: number;
}

export type ColumnButton = {
  icon: ReactElement;
  label: string;
  onClick: () => void;
};

export type MergedTableProps = TableProps & Omit<DataGridProps, 'columns'> & { columns?: GridColDef[] };
