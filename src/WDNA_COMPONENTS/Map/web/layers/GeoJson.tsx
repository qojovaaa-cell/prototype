import { useEffect } from "react";
import { LinkData, MapLayerData, SiteData } from "../common/types";
import { useMap } from "../Map";
import {
  createPointFeatureCollection,
  createLineFeatureCollection,
  // createPolygonFeatureCollection
} from "../common/utils";

interface GeoJsonProps {
  data: MapLayerData;
}

type LayerType =
  | "symbol"
  | "raster"
  | "model"
  | "fill"
  | "line"
  | "circle"
  | "heatmap"
  | "fill-extrusion"
  | "building"
  | "raster-particle"
  | "hillshade";

const GeoJson = ({ data }: GeoJsonProps) => {
  const { map, isLoaded, addSource, addLayer, removeLayer, layerHover, layerClick } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;

    const mapLabelToLayerType = (label: string): LayerType => {
      switch (label) {
        case "points":
          return "circle";
        case "lines":
          return "line";
        case "polygons":
          return "fill";
        default:
          return "symbol"; // fallback or handle error
      }
    }

    let geojson;
    let layerType: LayerType = mapLabelToLayerType(data.label); // e.g., "point", "line", "polygon"
    let paint = {};

    // Choose feature collection and paint based on type
    switch (data.label) {
      case "points":
        geojson = createPointFeatureCollection(data.data as SiteData[]);
        paint = {
          // "circle-radius": data.config.radius || 5,
          "circle-radius": 5,
          "circle-color": Array.isArray(data.config.color)
            ? `rgb(${data.config.color.join(",")})`
            : (typeof data.config.color === "string" ? data.config.color : "rgba(0, 255, 34, 1)")
        };
        layerType = "circle";
        break;
      case "lines":
        geojson = createLineFeatureCollection(data.data as LinkData[]);
        paint = {
          "line-width": data.config.thickness || 1,
          "line-color": `rgb(${(data.config.strokeColor || [255, 0, 0]).join(",")})`
        };
        layerType = "line";
        break;
      case "polygons":
        // geojson = createPolygonFeatureCollection(data.data);
        // paint = {
        //   "fill-color": data.config.fillColor || "rgba(0,0,255,0.3)",
        //   "fill-outline-color": data.config.outlineColor || "#000"
        // };
        // layerType = "fill";
        break;
      default:
        return;
    }

    const sourceId = data.layerId;
    const layerId = `${data.layerId}-layer`;

    layerHover(layerId);
    layerClick(layerId);

    addSource(sourceId, { type: "geojson", data: geojson });

    addLayer({
      id: layerId,
      type: layerType,
      source: sourceId,
      paint
    });

    return () => {
      removeLayer(layerId);
    };
  }, [isLoaded, map, data]);

  return null;
};

export default GeoJson;