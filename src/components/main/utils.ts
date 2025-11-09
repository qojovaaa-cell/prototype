export const getDashboardData = (id: number) => {
  // Simulate an API call to fetch dashboard data
  return {
    widget: id === 179 ? 'COM_GIS' : 'COM_GRID_TABLE',
    title: id === 179 ? 'Vantage' : 'Data Table',
  }
}
