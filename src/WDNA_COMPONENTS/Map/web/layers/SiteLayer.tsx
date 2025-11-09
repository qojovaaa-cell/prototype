import { useEffect } from "react";
import { MapLayerData, SiteData } from "../common/types";
import { useMap } from "../Map";
import { createPointFeatureCollection } from "../common/utils";

interface LayerProps {
  data: MapLayerData;
  layerId: string;
  sourceId: string;
}

const SitesLayer = ({ data }: LayerProps) => {
  const { map, isLoaded, addSource, addLayer, removeLayer, layerClick, layerHover } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;

    const siteData = data.data as SiteData[];

    const geojson = createPointFeatureCollection(siteData);

    const sourceId = data.layerId;
    const layerId = `${data.layerId}-layer`;

    layerHover(layerId);

    layerClick(layerId);

    addSource(sourceId, { type: "geojson", data: geojson });

    addLayer({
      id: layerId,
      type: "circle",
      source: sourceId,
      paint: {
        "circle-radius": 5,
        // "circle-radius": data.config.radius || 5,
        "circle-color": Array.isArray(data.config.color)
          ? `rgb(${data.config.color.join(",")})`
          : (typeof data.config.color === "string" ? data.config.color : "rgba(0, 255, 34, 1)") // fallback color (blue)
      }
    });

    return () => {
      removeLayer(layerId);
    };
  }, [isLoaded, map, data]);

  return null;
};

export default SitesLayer;
