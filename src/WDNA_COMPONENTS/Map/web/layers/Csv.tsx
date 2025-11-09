import React, { useEffect } from 'react'
import { useMap } from '../Map';
import { CsvPointData } from '../common/types';
import { createCsvPointFeatureCollection } from '../common/utils';

interface CsvProps {
  data: CsvPointData;
}

const Csv = ({ data }: CsvProps) => {
  const { map, isLoaded, addSource, addLayer, removeLayer, layerHover, layerClick } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;
    const sourceId = data.layerId;
    const layerId = `${data.layerId}-layer`;
    const paint = {
      "circle-radius": 5,
      "circle-color": ["get", "color"] as any // or as ExpressionSpecification
    }
    const geojson = createCsvPointFeatureCollection(data.data);
    layerHover(layerId);
    layerClick(layerId);
    addSource(sourceId, { type: "geojson", data: geojson });
    addLayer({
      id: layerId,
      type: 'circle',
      source: sourceId,
      paint: paint
    });
    return () => {
      removeLayer(layerId);
    };
  }, [isLoaded, map, data]);
  return null;
}

export default Csv