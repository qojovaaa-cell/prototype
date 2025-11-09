import { useState, useMemo } from 'react';
import { Box, List, ListItem, ListItemText, Paper, InputAdornment, Chip } from '@mui/material';
import { Search, MapPin, Route, X } from 'lucide-react';
import mapboxgl from 'mapbox-gl';
import { useMap } from '../Map';
import { LinkData, SiteData, MapLayerData, CsvPointData } from './types';
import TextField from '@/lib/mui/TextField';

interface SearchResult {
  id: string;
  name: string;
  type: 'site' | 'link';
  coordinates: [number, number] | [number, number][];
  data: SiteData | LinkData;
}

interface MapSearchProps {
  layerData?: (MapLayerData | CsvPointData)[];
  onResultSelect?: (result: SearchResult) => void;
}

const MapSearch = ({ layerData, onResultSelect }: MapSearchProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { map, isLoaded } = useMap();

  const searchableData = useMemo(() => {
    const results: SearchResult[] = [];

    if (!layerData) return results;

    layerData.forEach(layer => {
      const label = layer.label || "unknown";
      const features = Array.isArray(layer.data) ? layer.data : [];

      features.forEach((feature: any) => {
        if (label === "points") {
          results.push({
            id: feature.id?.toString() || feature.name,
            name: feature.name,
            type: 'site',
            coordinates: feature.coord ? feature.coord : [feature.longitude, feature.latitude],
            data: feature
          });
        }
        else if (label === "lines") {
          results.push({
            id: feature.id?.toString() || feature.name,
            name: feature.name,
            type: 'link',
            coordinates: [feature.coord1, feature.coord2],
            data: feature
          });
        }
        // else if (label === "polygons") {
        //   results.push({
        //     id: feature.id?.toString() || feature.name,
        //     name: feature.name,
        //     type: 'polygon',
        //     coordinates: feature.coordinates, // adjust to your polygon data structure
        //     data: feature
        //   });
        // }
      });
    });

    return results;
  }, [layerData]);

  // Filter results based on search term
  const filteredResults = useMemo(() => {
    if (!searchTerm.trim()) return [];

    const term = searchTerm.toLowerCase();
    return searchableData.filter(result =>
      result.name.toLowerCase().includes(term) ||
      result.id.toLowerCase().includes(term)
    );
  }, [searchTerm, searchableData]);

  // Handle result selection
  const handleResultSelect = (result: any) => {
    setSearchTerm(result.name);
    setIsOpen(false);
    console.log('Selected result:', result);
    if (map && isLoaded) {
      if (result.type === 'site') {
        // Zoom to site
        const coords = result.data.coord ? result.data.coord as [number, number] : [result.data.longitude, result.data.latitude] as [number, number];
        map.flyTo({
          center: coords,
          zoom: 16,
          duration: 1000
        });

        // Highlight the site temporarily
        highlightFeature(result);
      } else {
        // Zoom to link bounds
        console.log('Zooming to link bounds', result);
        const coords = result.coordinates as [number, number][];
        const bounds = new mapboxgl.LngLatBounds(coords[0], coords[1]);

        map.fitBounds(bounds, {
          padding: 50,
          duration: 1000
        });

        highlightFeature(result);
      }
    }

    if (onResultSelect) {
      onResultSelect(result);
    }
  };

  const highlightFeature = (result: SearchResult) => {
    if (!map) return;

    const highlightId = 'search-highlight';

    if (map.getLayer(highlightId)) {
      map.removeLayer(highlightId);
    }
    if (map.getSource(highlightId)) {
      map.removeSource(highlightId);
    }

    if (result.type === 'site') {
      const coords = result.coordinates as [number, number];
      map.addSource(highlightId, {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: coords
          },
          properties: {}
        }
      });

      map.addLayer({
        id: highlightId,
        type: 'circle',
        source: highlightId,
        paint: {
          'circle-radius': 12,
          'circle-color': '#ff0000',
          'circle-opacity': 0.8,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#ffffff'
        }
      });
    } else {
      const coords = result.coordinates as [number, number][];
      map.addSource(highlightId, {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: coords
          },
          properties: {}
        }
      });

      map.addLayer({
        id: highlightId,
        type: 'line',
        source: highlightId,
        paint: {
          'line-width': 4,
          'line-color': '#ff0000',
          'line-opacity': 0.8
        }
      });
    }

    setTimeout(() => {
      if (map.getLayer(highlightId)) {
        map.removeLayer(highlightId);
      }
      if (map.getSource(highlightId)) {
        map.removeSource(highlightId);
      }
    }, 3000);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <Box >
      <TextField
        sx={{ width: '300px' }}
        placeholder="Search sites and links..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search size={20} color='white' />
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <X size={16} color='white' style={{ cursor: 'pointer' }} onClick={clearSearch} />
            </InputAdornment>
          )
        }}
      />

      {isOpen && filteredResults.length > 0 && (
        <Paper
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1000,
            maxHeight: 300,
            overflow: 'auto',
            mt: 1
          }}
        >
          <List dense>
            {filteredResults.map((result, index) => (
              <ListItem
                key={`${result.id}-${index}`}
                component="button"
                onClick={() => handleResultSelect(result)}
                sx={{
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    cursor: 'pointer'
                  }
                }}
              >
                <Box sx={{ mr: 1 }}>
                  {result.type === 'site' ? (
                    <MapPin size={16} color="#1976d2" />
                  ) : (
                    <Route size={16} color="#9c27b0" />
                  )}
                </Box>
                <ListItemText
                  primary={result.name}
                  secondary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={result.type}
                        size="small"
                        color={result.type === 'site' ? 'primary' : 'secondary'}
                      />
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
};

export default MapSearch;