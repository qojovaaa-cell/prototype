interface BaseLayerData {
  id: string;
  name: string;
  operator: string;
  vendor: string;
  type: string;
}

interface SiteData extends BaseLayerData {
  coord: [number, number];
  icon: string;
}

interface LinkData extends BaseLayerData {
  coord1: [number, number];
  coord2: [number, number];
}

interface LayerConfig {
  id: string;
  name: string;
  type: 'sites' | 'links' | 'polygons' | 'heatmap';
  visible: boolean;
  config: {
    color?: string | [number, number, number];
    radius?: number;
    thickness?: number;
    strokeColor?: [number, number, number];
    fillColor?: [number, number, number];
    opacity?: number;
  };
  fieldsToShow: Array<{ name: string }>;
}

export interface CsvData {
  name: string;
  latitude: number;
  longitude: number;
  color: string;
  icon: string;
  category: string;
}

export interface CsvPointData {
  layerId: string;
  label: string;
  data: CsvData[];
}

interface MapLayerData {
  info: {
    header: any[];
    headerId: any[];
    groupDateTime: string;
  };
  data: LinkData[] | SiteData[];
  type: string;
  layerId: string;
  layerName: string;
  name: string;
  label: string;
  config: LayerConfig['config'];
  fieldsToShow: LayerConfig['fieldsToShow'];
  request: any[];
}

type MapProps = {
  accessToken?: string;
  style?: string; // Mapbox style URL
  center?: [number, number];
  zoom?: number;
  className?: string;
  height?: string | number;
  children?: React.ReactNode;
  onLoad?: (map: mapboxgl.Map) => void;
  options?: Partial<mapboxgl.MapboxOptions>;
};

enum MapType {
  STREET = 'mapbox://styles/mapbox/streets-v11',
  SATELLITE = 'mapbox://styles/mapbox/satellite-v9',
  DARK = 'mapbox://styles/mapbox/dark-v11',
  LIGHT = 'mapbox://styles/mapbox/light-v11',
  NAVIGATION_DAY = 'mapbox://styles/mapbox/navigation-day-v1',
  NAVIGATION_NIGHT = 'mapbox://styles/mapbox/navigation-night-v1',
}

export { MapType, MapProps, SiteData, LinkData, LayerConfig, MapLayerData };