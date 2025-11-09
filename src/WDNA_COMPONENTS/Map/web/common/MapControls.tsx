import { Box } from '@mui/material';
import { CsvPointData, MapLayerData } from './types';
import MapSearch from './MapSearch';

interface MapControlsProps {
  layerData?: (MapLayerData | CsvPointData)[];
}

const MapControls = ({ layerData }: MapControlsProps) => {

  return (
    <Box
      sx={{
        position: 'absolute',
        zIndex: 1000,
        top: 159,
        right: 70
      }}
    >
      <MapSearch
        layerData={layerData}
        onResultSelect={(result) => {
          console.log('Selected:', result);
        }}
      />
    </Box>
  );
};

export default MapControls;