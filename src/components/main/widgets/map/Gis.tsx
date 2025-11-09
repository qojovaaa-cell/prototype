
import { useEffect, useState } from "react";
import { ComponentProps } from "@/lib/common/type";
import MapControls from "@/WDNA_COMPONENTS/Map/web/common/MapControls";
import Map from "@/WDNA_COMPONENTS/Map/web/Map";
import { fetchMapData } from "@/api/api";
import { ThresholdElementType } from "@/types/common";
import PageLoader from "@/context/PageLoader";
import LayerManager from "@/WDNA_COMPONENTS/Map/web/layers/LayerManager";
import GeoJson from "@/WDNA_COMPONENTS/Map/web/layers/GeoJson";
import { MapLayerData, CsvPointData } from "@/WDNA_COMPONENTS/Map/web/common/types";
import Csv from "@/WDNA_COMPONENTS/Map/web/layers/Csv";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/context/hooks/customhooks";

const Gis = ({ dashboardWidget }: ComponentProps) => {
  const { toast } = useToast();
  const [importData, setImportData] = useState<CsvPointData | undefined>(undefined);
  const center = dashboardWidget?.dashboardConfig?.configuration?.center || [-6.495091, 37.14113];
  const { data, isLoading, isError, error } = useQuery<MapLayerData[]>({
    queryKey: ['mapData', dashboardWidget],
    queryFn: async (): Promise<MapLayerData[]> => {
      const thresholdValues = extractThresholdValues(dashboardWidget.threshold);
      const { data } = await fetchMapData({ layer: 'map' }, dashboardWidget, generateDateRange(), thresholdValues)
      return data;
    },
    retry: 1,
  })


  const extractThresholdValues = (threshold?: ThresholdElementType[]) => {
    if (!Array.isArray(threshold)) return [];

    return threshold.flatMap(item => {
      return Object.values(item).flat();
    });
  };


  // for now, integrate the dates from the sidebar calendar
  const generateDateRange = () => {
    const now = new Date();
    const to = now.toISOString();

    const from = new Date(now.getTime() - (24 * 60 * 60 * 1000)).toISOString();

    return { from, to };
  };

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to load table data.',
        variant: 'error',
        destructive: true,
        duration: 3000,
      });
    }
  }, [isError, error]);

  if (isLoading) return <PageLoader open={isLoading} />;

  return (
    <Map center={[-6.495091, 37.14113]} zoom={7} height="600px">
      {data && data.map((layer) => (
        <GeoJson key={layer.layerId || layer.name} data={layer} />
      ))}
      {importData && (
        <Csv data={importData} />
      )}
      <MapControls
        layerData={[
          ...(data ?? []),
          ...(importData ? [importData] : [])
        ]}
      />
      <LayerManager layerData={[
        ...(data ?? []),
        ...(importData ? [importData] : [])
      ]} setImportData={setImportData} position="top-left" />
    </Map>
  )
}

export default Gis;