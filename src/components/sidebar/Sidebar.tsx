import { Divider } from '@mui/material'
import WdnaCalendar from 'wdna-calendar';
import SidebarDrawer from './SidebarDrawer';
import Carousel from './carousel/Carousel';

const cfgCalendar = {
  "name": "ALL",
  "granularity": "D",
  "mode": "range",
  "enabledModes": [
    "single",
    "range",
    "multiple"
  ],
  "dayStart": 0,
  "dayEnd": -1,
  "removeGranularityControl": false,
  "removeShortcutControl": false,
  "disableGranularityControl": false,
  "disableShortcutControl": false,
  "showHourSelector": true,
  "maxDayOffset": 0,
  "maxMonthOffset": 0,
  "enabledGranularity": [
    "A",
    "D",
    "W",
    "Y",
    "M",
    "N",
    "R",
    "H"
  ],
  "shortcuts": {
    "A": [
      -2,
      -3,
      -5,
      -6,
      -7,
      -8,
      4,
      5
    ],
    "R": [
      -5,
      -3,
      -2,
      2,
      3,
      5
    ],
    "D": [
      -2,
      -3,
      -5,
      -6,
      -7,
      -8,
      4,
      5
    ],
    "H": [
      -5,
      -3,
      -2,
      2,
      3,
      5
    ],
    "Y": [
      -10,
      -5,
      -3,
      3,
      5
    ],
    "W": [
      -4,
      -3,
      -2,
      5,
      6
    ],
    "M": [
      -4,
      -3,
      -2,
      5,
      6
    ]
  },
  "rangeShortcutSelected": 0
}

const Sidebar = () => {
  return (
    <SidebarDrawer>
      <div>
        <Carousel
          key="sidebarSlider"
        // custom={custom}
        // dashboardId={dashboardId}
        // permissions={hasPermissions}
        // verticalId={myVerticalId}
        // updateSidebar={this.updateSidebar}
        />
      </div>
      <Divider variant='middle' sx={{ borderColor: '#3e4244' }} className='!mb-5' />
      <div className='px-4 mb-4'>
        <WdnaCalendar
          handlePlay={() => { }}
          // TODO: Review, remove if not used in dashboard
          handleModeChange={() => { }}
          handleGranularityChange={() => { }}
          handleError={() => { }}
          handleWarning={() => { }}
          config={cfgCalendar}
          forceEndDateToday={false}
          disableDateInput={false}
          disableDatePicker={false}
          removeDateUpperDisplay={false}
          removePlayButton={false}
          removeGranularityControl={false}
          removeShortcutControl={false}
          disableGranularityControl={false}
          disableShortcutControl={false}
        />
      </div>
    </SidebarDrawer>
  )
}

export default Sidebar