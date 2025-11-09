import { Box, Paper, Typography, FormControlLabel, Divider, Modal, Menu, Tabs, Tab } from '@mui/material'
import { CsvPointData, MapLayerData } from '../common/types';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Layers, Plus, X } from 'lucide-react';
import { Button, IconButton } from '@/lib/mui';
import { useEffect, useState, } from 'react';
import { useMap } from '../Map';
import { useDrawer } from '@/context/DrawerProvider';
import MapDataImport from './MapDataImport';

interface LayerManagerProps {
  layerData?: (MapLayerData | CsvPointData)[];
  setImportData: (data: CsvPointData) => void;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const tabOptions = ['Layers', 'Upload'];

const LayerManager = ({ layerData, setImportData }: LayerManagerProps) => {
  const { setLayerVisibility } = useMap();
  const [isOpen, setIsOpen] = useState(false);
  const [layerVisibility, setLayerVisibilityState] = useState<Record<string, boolean>>({});
  const [addLayerOpen, setAddLayerOpen] = useState(false);
  const [tabIndex, setTabIndex] = useState(0);
  const { isDrawerOpen } = useDrawer();

  const handleLayerVisibility = (layerId: string, visible: boolean) => {
    const newLayerVisibility = { ...layerVisibility, [layerId]: visible };
    console.log('newLayerVisibility: ', newLayerVisibility);
    setLayerVisibilityState(newLayerVisibility);
    setLayerVisibility(layerId, visible);
  };

  useEffect(() => {
    if (layerData && layerData.length > 0 && Object.keys(layerVisibility).length === 0 || layerData && layerData.length !== Object.keys(layerVisibility).length) {
      const initialState: Record<string, boolean> = {};
      layerData.forEach(layer => {
        initialState[`${layer.layerId}-layer`] = true;
      });
      console.log('naset initialState');
      setLayerVisibilityState(initialState);
    }
  }, [layerData]);

  useEffect(() => {
    console.log('Layer Data changed: ', layerVisibility);
  }, [layerVisibility]);

  return (
    <Box
      sx={{
        position: 'absolute',
        zIndex: 1000,
        top: 159,
        left: isDrawerOpen ? 270 : 80,
        transition: isDrawerOpen ? 'none' : 'left 0.2s ease-in-out'
      }}
    >
      <Paper
        sx={{
          width: isOpen ? 280 : 'auto',
          height: isOpen ? 'auto' : 'auto',
          overflow: 'hidden',
          transition: 'all 0.3s ease-in-out',
          backgroundColor: '#2e2f30ff',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}
      >
        <IconButton
          onClick={() => setIsOpen(!isOpen)}
          sx={{
            position: isOpen ? 'absolute' : 'static',
            top: isOpen ? 8 : 'auto',
            right: isOpen ? 8 : 'auto',
            backgroundColor: isOpen ? 'rgba(255, 255, 255, 0.1)' : '#2e2f30ff',
            borderRadius: 1,
            height: 25,
            width: 25,
            zIndex: 1001,
            '&:hover': {
              backgroundColor: isOpen ? 'rgba(255, 255, 255, 0.2)' : '#343536ff'
            }
          }}
        >
          {isOpen ? <ChevronLeft size={16} color='white' /> : <ChevronRight size={16} color='white' />}
        </IconButton>

        {isOpen && (
          <Box sx={{ p: 2, pr: 5, minHeight: 200 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Layers size={20} color='white' />
              <Typography
                variant="h6"
                sx={{
                  ml: 1,
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: 600
                }}
              >
                Layer Manager
              </Typography>
            </Box>

            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mb: 2, mt: 2 }} />
            <Box sx={{ mb: 2 }}>
              <Button
                variant="contained"
                size='small'
                sx={{ color: 'white', borderColor: 'white' }}
                onClick={() => setAddLayerOpen(true)}
              >
                <Plus color='white' size={14} />Add Layer
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {layerData && (
                layerData.map((layer: (MapLayerData | CsvPointData)) => {
                  const layerId = `${layer.layerId}-layer`;
                  const isVisible = layerVisibility[layerId];
                  return (
                    <div>
                      <IconButton
                        onClick={() => handleLayerVisibility(layerId, !isVisible)}
                        sx={{
                          color: isVisible ? '#00728a' : 'gray',
                          backgroundColor: 'transparent',
                          borderRadius: 1,
                          height: 30,
                          width: 30,
                          padding: 0,
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}
                      >
                        {isVisible ? <Eye size={16} color='white' /> : <EyeOff size={16} color='white' />}
                      </IconButton>
                      <Typography variant="caption" sx={{ color: 'white', ml: 1 }}>
                        {'layerName' in layer
                          ? layer.layerName
                          : layer.layerId
                        } ({(layer.data as any[])?.length || 0})
                      </Typography>
                    </div>
                  )
                })
              )}
            </Box>
          </Box>
        )}
      </Paper>

      <Modal open={addLayerOpen}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            bgcolor: 'rgba(0, 0, 0, 0.42)',
          }}
        >
          <Box
            sx={{
              bgcolor: '#232324',
              borderRadius: 3,
              boxShadow: 6,
              p: 4,
              minWidth: 520,
              minHeight: 320,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div className='w-full flex justify-between items-center'>
              <Typography variant="h6" sx={{ color: 'white' }}>
                Add Data To Map
              </Typography>
              <IconButton
                onClick={() => setAddLayerOpen(false)}
                sx={{
                  marginTop: -7,
                  marginRight: -2,
                  ":hover": { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                }}>
                <X color='white' size={16} />
              </IconButton>
            </div>
            <Tabs value={tabIndex} onChange={(_, newValue) => setTabIndex(newValue)} sx={{ mb: 2 }}>
              {tabOptions.map((option) => {
                return (
                  <Tab
                    key={option}
                    sx={{
                      color: '#fff',
                      borderTopLeftRadius: 5,
                      borderTopRightRadius: 5,
                      marginRight: 0.2,
                      '&.Mui-selected': {
                        color: '#00728a',
                      },
                    }}
                    label={option} />
                )
              })}
            </Tabs>
            {tabIndex === 0 && (
              <div>Layers</div>
            )}
            {tabIndex === 1 && (<MapDataImport setImportData={setImportData} setAddLayerOpen={setAddLayerOpen} />)}
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}

export default LayerManager