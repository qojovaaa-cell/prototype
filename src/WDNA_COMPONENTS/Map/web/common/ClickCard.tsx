import { Backdrop, Box, Fade, Paper } from '@mui/material'
import React, { useState } from 'react'
import { InteractiveData } from '../Map';
import { IconButton } from '@/lib/mui/Button';
import { Maximize2, Minimize2, X } from 'lucide-react';
import Table from '@/WDNA_COMPONENTS/Table/Table';

interface ClickCardProps {
  clickedData: InteractiveData | null;
  setClickedData: (data: InteractiveData | null) => void;
}

const ClickCard = ({ clickedData, setClickedData }: ClickCardProps) => {
  if (!clickedData) return null;
  const [fullScreen, setFullScreen] = useState(false);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent backdrop click
    setClickedData(null);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent backdrop click
    setFullScreen(!fullScreen);
  };

  return (
    <Backdrop open={!!clickedData} onClick={() => setClickedData(null)} sx={{ zIndex: 1000 }}>
      <Paper
        sx={{
          p: 1.5,
          maxWidth: fullScreen ? '95vw' : 1050,
          minWidth: 180,
          maxHeight: fullScreen ? '95vh' : 'auto',
          width: fullScreen ? '95vw' : 'auto',
          boxShadow: 3,
          border: '1px solid rgba(0,0,0,0.1)',
          background: 'linear-gradient(to top left, #3f4457, rgba(6, 22, 40, 0.95))',
          overflow: fullScreen ? 'auto' : 'visible',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end items-center mb-2 gap-0.5">
          <IconButton
            size="small"
            onClick={handleFullscreen}
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' }
            }}
          >
            {fullScreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </IconButton>

          <IconButton
            size="small"
            onClick={handleClose}
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'error.main' }
            }}
          >
            <X size={22} />
          </IconButton>
        </div>
        <Table widgetData={[clickedData]} />
      </Paper>
    </Backdrop>
  )
}

export default ClickCard