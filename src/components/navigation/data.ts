import { LayoutPanelLeft } from 'lucide-react';
import { ComponentType, ReactElement } from 'react';

export interface MenuItem {
  text: string;
  icon?: any;
  path?: string;
  subItems?: MenuItem[];
}

export const menuItems: MenuItem[] = [
  {
    text: 'Watcher',
    icon: LayoutPanelLeft,
    subItems: [
      {
        text: 'SampleTable',
        icon: LayoutPanelLeft,
        path: '/table'
      },
      {
        text: 'Map',
        icon: LayoutPanelLeft,
        path: '/map'
      }
    ]
  },
  {
    text: 'Auditor',
    icon: LayoutPanelLeft,
    path: '/analytics'
  },
  { text: 'Discovery', icon: LayoutPanelLeft, path: '/users' },
  { text: 'Configurations', icon: LayoutPanelLeft, path: '/storage' },
  { text: 'Administration', icon: LayoutPanelLeft, path: '/settings' },
];

export const myNavigation = [
  {
    "title": "Bookmarks",
    "class": "header-element",
    "icon": "wdna-ico-icon-star",
    "items": [
      {
        "title": "AutoMail",
        "route": "/dashboard/31",
        "icon": ""
      },
      {
        "title": "Vantage",
        "route": "/dashboard/179",
        "icon": ""
      },
      {
        "title": "Auto Mail/Report",
        "route": "/dashboard/53",
        "icon": ""
      }
    ]
  },
  {
    "title": "Watcher",
    "class": "header-element",
    "icon": "wdna-ico-icon-dashboard",
    "items": [
      {
        "title": "Wireless",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "FM Corba",
            "route": "/dashboard/184"
          },
          {
            "title": "Forecasting",
            "route": "/dashboard/209"
          },
          {
            "title": "Gauge Chart",
            "route": "/dashboard/216"
          },
          {
            "title": "GIS mapa spain and mexico",
            "route": "/dashboard/195"
          },
          {
            "title": "Gis predefined",
            "route": "/dashboard/185"
          },
          {
            "title": "Insider",
            "route": "/dashboard/207"
          },
          {
            "title": "Integrity Forecasting 4G",
            "route": "/dashboard/214"
          },
          {
            "title": "Inventory Smart widget",
            "route": "/dashboard/213"
          },
          {
            "title": "Main Dashboard",
            "route": "/dashboard/7"
          },
          {
            "title": "Main Dashboard 1",
            "route": "/dashboard/180"
          },
          {
            "title": "Main Dashboard 2",
            "route": "/dashboard/181"
          },
          {
            "title": "Maptiler - NowCasting",
            "route": "/dashboard/230"
          },
          {
            "title": "Maptiler - Vantage ",
            "route": "/dashboard/217"
          },
          {
            "title": "Maptiler - Weather Radar",
            "route": "/dashboard/231"
          },
          {
            "title": "Maptiler - Widget GIS",
            "route": "/dashboard/234"
          },
          {
            "title": "Oss Integrity RT",
            "route": "/dashboard/212"
          },
          {
            "title": "Retainability H4G",
            "route": "/dashboard/186"
          },
          {
            "title": "Sensor last status",
            "route": "/dashboard/194"
          },
          {
            "title": "Special Events list",
            "route": "/dashboard/182"
          },
          {
            "title": "TASK 74644",
            "route": "/dashboard/237"
          },
          {
            "title": "TEST TEL SMART WIDGET",
            "route": "/dashboard/236"
          },
          {
            "title": "Todos los smart widgets TEL",
            "route": "/dashboard/215"
          },
          {
            "title": "Vantage",
            "route": "/dashboard/179"
          },
          {
            "title": "Vantage Jester",
            "route": "/dashboard/177"
          },
          {
            "title": "[IOT] Device Comparator",
            "route": "/dashboard/233"
          },
          {
            "title": "[IOT] Gauge Chart",
            "route": "/dashboard/232"
          }
        ]
      },
      {
        "title": "Waste",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "Clients list",
            "route": "/dashboard/22"
          },
          {
            "title": "Energy meter list",
            "route": "/dashboard/199"
          },
          {
            "title": "Mardavall water flat new",
            "route": "/dashboard/174"
          },
          {
            "title": "Mix Verticals",
            "route": "/dashboard/208"
          },
          {
            "title": "Sheraton water flat new",
            "route": "/dashboard/176"
          },
          {
            "title": "Son Vida water flat new",
            "route": "/dashboard/175"
          },
          {
            "title": "Test Calendar",
            "route": "/dashboard/206"
          },
          {
            "title": "Test Calendar Marti",
            "route": "/dashboard/238"
          },
          {
            "title": "Waste© dashboard",
            "route": "/dashboard/3"
          },
          {
            "title": "Water alarm list",
            "route": "/dashboard/190"
          },
          {
            "title": "Water dashboard",
            "route": "/dashboard/6"
          },
          {
            "title": "Water flow Son Vida",
            "route": "/dashboard/41"
          },
          {
            "title": "Water meter comparison",
            "route": "/dashboard/30"
          },
          {
            "title": "Water meter list",
            "route": "/dashboard/23"
          },
          {
            "title": "Water sensor list",
            "route": "/dashboard/28"
          },
          {
            "title": "Water sensor list (Samuel)",
            "route": "/dashboard/192"
          },
          {
            "title": "Water wells list",
            "route": "/dashboard/24"
          },
          {
            "title": "Watts meter list",
            "route": "/dashboard/196"
          },
          {
            "title": "Ambience Monitoring",
            "route": "/ambience/2"
          },
          {
            "title": "Spa Ambience Monitoring",
            "route": "/ambience/3"
          }
        ]
      },
      {
        "title": "Custom Dashboard",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "Add custom dashboard",
            "route": "/dashboard/2"
          },
          {
            "title": "My custom dashboards",
            "route": "/dashboard/1"
          }
        ]
      },
      {
        "title": "Pruebas v2",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "COM_GRID_TABLE-TEL_ACTIVE_COUNTERS_LIST",
            "route": "/dashboard/220"
          },
          {
            "title": "COM_GRID_TABLE-TEL_CM_TABLE_LIST",
            "route": "/dashboard/221"
          },
          {
            "title": "COM_GRID_TABLE-TEL_MASTER_DETAIL",
            "route": "/dashboard/229"
          },
          {
            "title": "COM_GRID_TABLE-TEL_MASTER_SUMMARY",
            "route": "/dashboard/228"
          },
          {
            "title": "COM_GRID_TABLE-TEL_PARAMETER_FINDER",
            "route": "/dashboard/218"
          },
          {
            "title": "COM_GRID_TABLE-TEL_PM_FAMILY_LIST",
            "route": "/dashboard/219"
          },
          {
            "title": "COM_TILE_SUMMARY-TEL_PM_DATA",
            "route": "/dashboard/222"
          },
          {
            "title": "TEL_SMART_WIDGET-TEL_FORECASTING",
            "route": "/dashboard/225"
          },
          {
            "title": "TEL_SMART_WIDGET-TEL_INVENTORY",
            "route": "/dashboard/226"
          },
          {
            "title": "TEL_SMART_WIDGET-TEL_ON_AIR",
            "route": "/dashboard/224"
          },
          {
            "title": "TEL_SMART_WIDGET-TEL_OSS_INTEGRITY_RT",
            "route": "/dashboard/227"
          },
          {
            "title": "TEL_SMART_WIDGET-TEL_PM_DATA",
            "route": "/dashboard/223"
          }
        ]
      },
      {
        "title": "Altán",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "Licenses BTS",
            "route": "/dashboard/32"
          }
        ]
      },
      {
        "title": "Weather",
        "route": "/weather/1"
      }
    ]
  },
  {
    "title": "Auditor",
    "class": "header-element",
    "icon": "wdna-ico-icon-auditor",
    "items": [
      {
        "title": "Repository",
        "icon": "wdna-ico-icon-realtime",
        "items": [
          {
            "title": "SubRepository",
            "icon": null,
            "items": [
              {
                "title": "SubRepository2",
                "icon": null,
                "items": [
                  {
                    "title": "Repository",
                    "route": "/dashboard/44"
                  }
                ]
              },
              {
                "title": "LeftSidebar Crud",
                "route": "/dashboard/70"
              }
            ]
          }
        ]
      },
      {
        "title": "Coverage",
        "icon": "wdna-ico-icon-dashboard",
        "items": [
          {
            "title": "Footprint Overshooters",
            "route": "/dashboard/235"
          }
        ]
      },
      {
        "title": "Auto Mail/Report",
        "route": "/dashboard/53"
      },
      {
        "title": "AutoRefresh 10s",
        "route": "/dashboard/210"
      },
      {
        "title": "AutoRefresh disable",
        "route": "/dashboard/211"
      },
      {
        "title": "Availability E4G",
        "route": "/dashboard/191"
      },
      {
        "title": "Availability H4G",
        "route": "/dashboard/60"
      },
      {
        "title": "FDS Alarms",
        "route": "/dashboard/68"
      },
      {
        "title": "FM SNMP Alarmas",
        "route": "/dashboard/54"
      },
      {
        "title": "GIS viewer CM",
        "route": "/dashboard/17"
      },
      {
        "title": "GIS viewer FM",
        "route": "/dashboard/16"
      },
      {
        "title": "Licenses Usage",
        "route": "/dashboard/33"
      },
      {
        "title": "MasterCells / MasterSites",
        "route": "/dashboard/39"
      },
      {
        "title": "Parameter finder",
        "route": "/dashboard/34"
      },
      {
        "title": "PRUEBAS",
        "route": "/dashboard/69"
      },
      {
        "title": "Test Mlluch",
        "route": "/dashboard/170"
      },
      {
        "title": "Threshold Dsp Alarms",
        "route": "/dashboard/56"
      },
      {
        "title": "Threshold FM Alarms",
        "route": "/dashboard/55"
      },
      {
        "title": "Threshold PM Alarms",
        "route": "/dashboard/59"
      },
      {
        "title": "Total Alarms",
        "route": "/dashboard/62"
      },
      {
        "title": "Water flow Mardavall",
        "route": "/dashboard/40"
      },
      {
        "title": "WOs Traffic",
        "route": "/dashboard/61"
      }
    ]
  },
  {
    "title": "Discovery",
    "class": "header-element",
    "icon": "wdna-ico-icon-discovery",
    "items": [
      {
        "title": "On Air",
        "route": "/dashboard/67"
      }
    ]
  },
  {
    "title": "Configuration",
    "class": "header-element",
    "icon": "wdna-ico-icon-config",
    "items": [
      {
        "title": "Active Counters",
        "route": "/dashboard/48"
      },
      {
        "title": "Active Pm Tables",
        "route": "/dashboard/50"
      },
      {
        "title": "Automation Alarm",
        "route": "/dashboard/203"
      },
      {
        "title": "CM Table",
        "route": "/dashboard/36"
      },
      {
        "title": "Kpis",
        "route": "/dashboard/46"
      },
      {
        "title": "Pm Family",
        "route": "/dashboard/52"
      },
      {
        "title": "Threshold FM",
        "route": "/dashboard/57"
      },
      {
        "title": "Threshold PM",
        "route": "/dashboard/42"
      }
    ]
  },
  {
    "title": "Administration",
    "class": "header-element",
    "icon": "wdna-ico-icon-admin",
    "items": [
      {
        "title": "Last User Access",
        "route": "/last_user_access/4"
      },
      {
        "title": "Module",
        "route": "/module/5"
      },
      {
        "title": "Users",
        "route": "/users/6"
      }
    ]
  }
] 