export type WidgetGridConfig = {
  center?: any;
  columnAlias?: Record<string, string>;
  columnsToHide?: string[];
  columnsToHideToMore?: string[];
  customColumnsDefs?: Record<string, any>;
  customCellStyles?: any;
  drilldowns?: Record<string, number>;
  height?: string;
  options?: any;
  pagination?: boolean;
  selection?: any;
  style?: React.CSSProperties;
  typeData?: string;
  // TOOD: only for gis review ??
  url?: string;
  zoom?: number;
  // TODO: other configuration ??
  display?: string;
  showKPIs?: boolean;
  // TODO: flow config
  activeControl?: boolean;
  // initialEdges?: ReactFlow.Edge[];
  initialEdges?: any[];
  legendElementName?: string;
  legendPosition?: string;
  // initialNodes?: ReactFlow.Node[];
  initialNodes?: any[];
  showLegend?: boolean;
};

export type DisplayConfig = {
  column?: number;
  columnSpan?: number;
  configuration?: WidgetGridConfig;
  drag?: boolean;
  interaction?: boolean;
  resize?: boolean;
  row?: number;
  rowSpan?: number;
  style?: {
    borderWidget?: string;
    backgroundColor?: string;
    backgroundHeader?: string;
  };
};

export type IdNameType<T extends string | number | undefined = string> = {
  id: T;
  name: string;
};

export type DataSource<T extends string | number = string> = IdNameType<T> & {
  color: string;
  config?: object;
  counter: string;
  type: string;
  yAxis: number;
};

export type ThresholdType = {
  min: number;
  max: number;
  color: string;
  value?: number;
  type?: number;
}

export type ThresholdElementType = {
  [key: number]: ThresholdType[];
}

export type DashItemConfig = {
  arrayDataId?: string[];
  category?: string;
  dashboardAdd?: number;
  dashboardConfig?: DisplayConfig;
  dashboardEdit?: number;
  dataSource?: DataSource[];
  drilldown?: number;
  familyLevelId?: number;
  filterDataId?: string[];
  filterElementLicenseId?: string[];
  filterGroupLevelId?: string;
  filterLevelLicenseId?: string;
  graphModeId?: number;
  groupColumnId?: string;
  groupLevelId?: string;
  groupLevelsFilterId?: string;
  id?: number;
  isDrilldown?: boolean;
  itemId?: number;
  key?: string;
  kpiCounterSelected?: DataSource[];
  label?: string;
  limit?: number;
  mainKPICon?: IdNameType;
  masterFilterDataId?: string[];
  masterFilterId?: string;
  masterFilterIdAlias?: string;
  masterTypeId?: string;
  onlyActive?: boolean;
  // onPlay?: boolean;
  operVendTech?: string;
  parameterFinderText?: string;
  parameterId?: any[];
  // props?: any;
  remove?: boolean;
  showSQLQueryBuilder?: boolean;
  sqlBuilderConfig?: any;
  subType?: string;
  tableOrderBy?: any;
  threshold?: ThresholdElementType[];
  title?: string;
  typeData?: string;
  typeId?: string;
  upsert?: boolean;
  vendorId?: number;
  vendTech?: string;
  verticalId: number;
  widget?: string;
  widgetTypeId: number;
  zIndex?: number;
  zones?: number[];
  country?: string;
};

export type WidgetDO = DashItemConfig & {
  granularity?: string;
  unit?: string;
};

export type CalendarDefault = {
  granularity?: string;
  dayStart?: number;
  dayEnd?: number;
  showHourSelector?: number;
  mode?: string;
  enabledGranularity?: string;
  enabledModes?: string;
  rangeShortcutSelected?: number;
};

export type CfgCalendar = {
  name: string;
  granularity: string;
  mode: string;
  enabledModes: string[];
  dayStart?: number;
  dayEnd?: number;
  showHourSelector?: boolean;
  maxDayOffset?: number;
  maxMonthOffset?: number;
  enabledGranularity: string[];
  shortcuts: Record<string, number[]>;
  rangeShortcutSelected?: number;
};

export type WidgetDashboardDO = {
  disableTimeSelector?: boolean;
  filterWidgets?: string;
  items?: WidgetDO[];
  logicalQueries?: boolean;
  modeTimeSelector?: boolean;
  showSidebar?: boolean;
  title?: string;
  verticalId?: number;
  // time and calendar configs
  autoRefresh: boolean;
  showCalendar: boolean;
  calendarDefault?: CalendarDefault;
  cfgCalendarId: number;
  cfgCalendar: CfgCalendar;
  timeAutoRefresh?: number;
};

export type DashboardDO = IdNameType<number | undefined> & {
  filterWidgets?: string;
  logicalQueries?: boolean;
  permissions?: string;
  moduleId?: number | null;
  sectionName?: string;
  showSidebar?: boolean;
  verticalId?: number;
  verticalName?: string;
  visible?: boolean;
  // time and calendar configs
  autoRefresh: boolean;
  showCalendar: boolean;
  calendarDefault?: CalendarDefault;
  cfgCalendarId: number;
  cfgCalendar?: CfgCalendar;
};

/**
 * Custom dashboard definition object
 */
export type CustomDashboardDO = DashboardDO & {
  id?: number | null;
  items?: DashItemConfig[];
  owner?: boolean;
  shortCut?: boolean;
  shareExclude?: boolean;
  userId?: number;
  userName?: string;
  shareType?: string | null;
  shareValue?: string | null;
};