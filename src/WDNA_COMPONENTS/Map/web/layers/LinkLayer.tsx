import { useEffect } from "react";
import { LinkData, MapLayerData } from "../common/types";
import { useMap } from "../Map";
import { createLineFeatureCollection } from "../common/utils";

interface LayerProps {
  data: MapLayerData;
}

const LinksLayer = ({ data }: LayerProps) => {
  const { map, isLoaded, addSource, addLayer, removeLayer, layerHover, layerClick } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;

    const linkData = data.data as LinkData[];

    // Build GeoJSON FeatureCollection for lines
    const geojson = createLineFeatureCollection(linkData);

    const sourceId = data.layerId;
    const layerId = `${data.layerId}-layer`;

    layerHover(layerId);

    layerClick(layerId);

    addSource(sourceId, { type: "geojson", data: geojson });

    addLayer({
      id: layerId,
      type: "line",
      source: sourceId,
      paint: {
        "line-width": data.config.thickness || 1,
        "line-color": `rgb(${(data.config.strokeColor || [255, 0, 0]).join(",")})`
      }
    });

    return () => {
      removeLayer(layerId);
    };
  }, [isLoaded, map, data]);

  return null;
}

export default LinksLayer;