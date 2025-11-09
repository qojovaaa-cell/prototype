import { useContext, useEffect, useMemo, useState } from 'react';
import { fetchTableData } from '@/api/api';
import PageLoader from '@/context/PageLoader';
import { ComponentProps } from '@/lib/common/type';
import Table from '@/WDNA_COMPONENTS/Table/Table';
import { ColumnButtonFunctions, ColumnButtons, TableHeaders } from '@/WDNA_COMPONENTS/Table/type';
import { DashboardContext } from '@/components/main/MainDashboard';
import { useQuery } from '@tanstack/react-query';
import { useToast } from '@/context/hooks/customhooks';

const TableTemplate = ({ dashboardWidget }: ComponentProps) => {
  const { toast } = useToast();
  const context = useContext(DashboardContext);
  const { handleNewTab } = context || {};
  const { data, isLoading, isError } = useQuery<any[], Error>({
    queryKey: ['tableData', dashboardWidget?.typeData],
    queryFn: async (): Promise<any[]> => {
      if (!dashboardWidget?.typeData) return [];
      const response = await fetchTableData(dashboardWidget.typeData);
      return response.data;
    },
    retry: 1,
  })

  const tableButtons = useMemo(() => {
    const config = dashboardWidget?.dashboardConfig?.configuration || {};
    const tableBtnOptions: any[] = Array.isArray(config.options) ? config.options : [];

    const headerAllowed: TableHeaders[] = ['search', 'reset', 'filters', 'export', 'add'];
    const columnAllowed: ColumnButtons[] = ['info', 'edit', 'del', 'copy', 'graph', 'list', 'list2', 'assign', 'labels', 'icons', 'aCustom'];

    const tableHeaderBtns = tableBtnOptions
      .filter((b) => typeof b === 'string' && headerAllowed.includes(b as TableHeaders))
      .map((b) => b as TableHeaders);

    const columnButtons = tableBtnOptions
      .filter((b) => typeof b === 'string' && columnAllowed.includes(b as ColumnButtons))
      .map((b) => b as ColumnButtons);

    return { tableHeaderBtns, columnButtons };
  }, [dashboardWidget]);

  const columnFunction = useMemo((): ColumnButtonFunctions => {
    const TEST_COLUMNS_FUNCTION: ColumnButtonFunctions = {};
    for (const btn of tableButtons.columnButtons || []) {
      if (!btn) continue;

      if (btn === 'info') {
        TEST_COLUMNS_FUNCTION.info = handleNewTab;
      } else if (btn === 'edit') {
        TEST_COLUMNS_FUNCTION.edit = () => console.log('Edit button clicked');
      } else if (btn === 'del') {
        TEST_COLUMNS_FUNCTION.del = () => console.log('Delete button clicked');
      } else if (btn === 'copy') {
        TEST_COLUMNS_FUNCTION.copy = () => console.log('Copy button clicked');
      } else if (btn === 'graph') {
        TEST_COLUMNS_FUNCTION.graph = () => console.log('Graph button clicked');
      } else if (btn === 'list') {
        TEST_COLUMNS_FUNCTION.list = () => console.log('List button clicked');
      } else if (btn === 'list2') {
        TEST_COLUMNS_FUNCTION.list2 = () => console.log('List2 button clicked');
      } else if (btn === 'assign') {
        TEST_COLUMNS_FUNCTION.assign = () => console.log('Assign button clicked');
      } else if (btn === 'labels') {
        TEST_COLUMNS_FUNCTION.labels = () => console.log('Labels button clicked');
      } else if (btn === 'icons') {
        TEST_COLUMNS_FUNCTION.icons = () => console.log('Icons button clicked');
      } else if (btn === 'aCustom') {
        TEST_COLUMNS_FUNCTION.aCustom = () => console.log('Custom button clicked');
      }
    }
    return TEST_COLUMNS_FUNCTION;
  }, [tableButtons, handleNewTab]);

  const tableConfig = useMemo(() => {
    const config = dashboardWidget?.dashboardConfig?.configuration || {};

    return {
      hiddenColumns: config.columnsToHide || [],
      columnAlias: config.columnAlias || {},
      customColumnsDefs: config.customColumnsDefs || {},
      customCellStyles: config.customCellStyles || {},
      selection: config.selection || 'none',
      style: config.style || {},
      drilldowns: config.drilldowns || {}
    };
  }, [dashboardWidget]);

  useEffect(() => {

    if (isError) {
      toast({
        title: 'Error',
        description: 'Failed to load table data.',
        variant: 'error',
        destructive: true,
        duration: 3000,
      });
    }
  }, [isError, isLoading]);

  if (isLoading) return <PageLoader open={isLoading} />;
  return (
    <Table
      data={data || []}
      hiddenCols={tableConfig.hiddenColumns}
      alias={tableConfig.columnAlias}
      // customColumnsDefs={tableConfig.customColumnsDefs}
      customColumnsDefs={{
        "actionButtons": {
          "minWidth": 140
        },
        "showSidebar": {
          "minWidth": 150
        },
        "shortCut": {
          "minWidth": 135
        },
        "owner": {
          "minWidth": 100
        },
        "name": {
          "minWidth": 250
        },
        "shareExclude": {
          "minWidth": 135
        }
      }}
      customCellStyles={tableConfig.customCellStyles}
      columnButtons={tableButtons.columnButtons}
      columnButtonFunctions={columnFunction}
      tableButtons={tableButtons.tableHeaderBtns}
      draggableCols={true}
      enableAdjustGridSize={true}
      pageSizeOptions={[5, 10, 20, 50]}
      pageSize={10}
    // selection={tableConfig.selection}
    // drilldowns={tableConfig.drilldowns}
    />
  )
}

export default TableTemplate