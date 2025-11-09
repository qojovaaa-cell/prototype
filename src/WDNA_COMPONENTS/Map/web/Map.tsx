import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import { MapProps, MapType } from './common/types';
import HoverCard from './common/HoverCard';
import ClickCard from './common/ClickCard';
import { usePageHeight } from '@/context/hooks/customhooks';

export interface InteractiveData {
  id: string;
  lat: number;
  lon: number;
  name: string;
  operator: string;
  vendor: string;
  type: string;
  positionX?: number;
  positionY?: number;
}

export type MapContextType = {
  map: mapboxgl.Map | null;
  isLoaded: boolean;
  addSource: (id: string, source: mapboxgl.AnySourceData) => void;
  addLayer: (layer: mapboxgl.AnyLayer, beforeId?: string | undefined) => void;
  removeLayer: (id: string) => void;
  setLayerVisibility: (id: string, visible: boolean) => void;
  layerHover: (layerId: string) => void;
  layerClick: (layerId: string) => void;
  recenter: (lng: number, lat: number) => void;
};

// -----------------------------
// Context
// -----------------------------
const MapContext = createContext<MapContextType | undefined>(undefined);

export const useMap = (): MapContextType => {
  const context = useContext(MapContext);
  if (!context) throw new Error('useMap must be used inside a <Map />');
  return context;
};

const Map = ({
  style = MapType.DARK,
  center,
  zoom = 15,
  className,
  children,
  onLoad,
  options = {},
}: MapProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hoverData, setHoverData] = useState<InteractiveData | null>(null);
  const [clickedData, setClickedData] = useState<InteractiveData | null>(null);
  const pageHeight = usePageHeight();
  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN
    if (typeof window === 'undefined') return;
    if (mapRef.current) return;
    if (!containerRef.current) return;
    if (!mapboxgl.accessToken) return;

    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style,
      center,
      zoom,
      attributionControl: false,
      projection: "mercator",
      ...options,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    const onLoadInternal = () => {
      setIsLoaded(true);
      if (onLoad) onLoad(mapRef.current as mapboxgl.Map);
    };

    mapRef.current.on('load', onLoadInternal);

    // Resize observer so map reacts to container size changes
    const ro = new ResizeObserver(() => {
      mapRef.current && mapRef.current.resize();
    });
    ro.observe(containerRef.current);

    return () => {
      try {
        ro.disconnect();
      } catch (e) { }
      if (mapRef.current) {
        mapRef.current.off('load', onLoadInternal);
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const recenter = (lng: number, lat: number) => {
    const map = mapRef.current;
    if (!map) throw new Error('[Map] recenter: map is not initialized');
    map.flyTo({
      center: [lng, lat],
      zoom: 12,
      essential: true,
    });
  }

  const layerClick = (layerId: string) => {
    const map = mapRef.current;
    if (!map) throw new Error('[Map] addSource: map is not initialized');

    map.on("click", layerId, (featureObject) => {
      const features = map.queryRenderedFeatures(featureObject.point, { layers: [layerId] })[0];
      if (!features) return;
      const clickedData: InteractiveData = {
        id: features?.properties?.id,
        lat: featureObject.lngLat.lat,
        lon: featureObject.lngLat.lng,
        name: features?.properties?.name,
        operator: features?.properties?.operator,
        vendor: features?.properties?.vendor,
        type: features?.layer?.type || '',
      };
      console.log('clickedData', clickedData);
      setClickedData(clickedData);
    });
  }

  const layerHover = (layerId: string) => {
    const map = mapRef.current;
    if (!map) throw new Error('[Map] addSource: map is not initialized');

    map.on("mouseenter", layerId, (featureObject) => {
      const feature = featureObject.features?.[0];
      if (!feature) return;
      const hoveredData: InteractiveData = {
        id: feature?.properties?.id,
        lat: featureObject.lngLat.lat,
        lon: featureObject.lngLat.lng,
        name: feature?.properties?.name,
        operator: feature?.properties?.operator,
        vendor: feature?.properties?.vendor,
        type: feature?.layer?.type || '',
        positionX: featureObject.point.x,
        positionY: featureObject.point.y,
      };
      setHoverData(hoveredData);
    });

    map.on("mouseleave", layerId, () => {
      setHoverData(null);
    });
  }

  const addSource = (id: string, source: mapboxgl.AnySourceData) => {
    const map = mapRef.current;
    if (!map) throw new Error('[Map] addSource: map is not initialized');
    if (map.getSource(id)) {
      console.warn(`[Map] source with id '${id}' already exists. Skipping addSource.`);
      return;
    }
    map.addSource(id, source);
  };

  const addLayer = (layer: mapboxgl.AnyLayer, beforeId?: string) => {
    const map = mapRef.current;
    if (!map) throw new Error('[Map] addLayer: map is not initialized');
    if (map.getLayer((layer as any).id)) {
      console.warn(`[Map] layer with id '${(layer as any).id}' already exists. Skipping addLayer.`);
      return;
    }
    map.addLayer(layer as any, beforeId);
  };

  const removeLayer = (id: string) => {
    const map = mapRef.current;
    if (!map) return;
    if (map.getLayer(id)) {
      map.removeLayer(id);
    }
    if (map.getSource(id)) {
      try {
        map.removeSource(id);
      } catch (e) {
        // some sources are shared between layers — callers should handle source lifecycle
      }
    }
  };

  const setLayerVisibility = (id: string, visible: boolean) => {
    const map = mapRef.current;
    if (!map) return;
    if (!map.getLayer(id)) {
      console.warn(`[Map] setLayerVisibility: layer '${id}' not found.`);
      return;
    }
    map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
  };

  const ctxValue: MapContextType = {
    map: mapRef.current,
    isLoaded,
    addSource,
    addLayer,
    removeLayer,
    setLayerVisibility,
    layerHover,
    layerClick,
    recenter
  };

  return (
    <MapContext.Provider value={ctxValue}>
      <div
        ref={containerRef}
        className={className}
        style={{ width: '100%', height: pageHeight - 50 }}
        data-testid="map-container"
      />
      {children}
      <HoverCard hoverData={hoverData} />
      <ClickCard clickedData={clickedData} setClickedData={setClickedData} />
    </MapContext.Provider>
  );
};

export default Map;