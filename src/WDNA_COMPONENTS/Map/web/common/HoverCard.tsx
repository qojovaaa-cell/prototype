import { Fade, Paper, Box, Typography } from '@mui/material'
import { InteractiveData } from '../Map'

interface HoverCardProps {
  hoverData: InteractiveData | null
}

const HoverCard = ({ hoverData }: HoverCardProps) => {
  if (!hoverData) return null;
  return (
    <Fade in={!!hoverData} timeout={200}>
      <Paper
        sx={{
          position: 'absolute',
          left: hoverData.positionX ? hoverData.positionX + 15 : 0, // Offset to avoid cursor overlap
          top: hoverData.positionY ? hoverData.positionY + 100 : 0,  // Slight vertical offset
          zIndex: 1000,
          p: 1.5,
          maxWidth: 250,
          minWidth: 180,
          boxShadow: 3,
          border: '1px solid rgba(0,0,0,0.1)',
          pointerEvents: 'none', // Don't interfere with map interactions
          transform: 'translate(0, -100%)', // Position above cursor
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
            {hoverData.name || 'Site'}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            <strong>ID:</strong> {hoverData.id}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            <strong>Location:</strong> {hoverData.lat.toFixed(4)}, {hoverData.lon.toFixed(4)}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            <strong>Type:</strong> {hoverData.type}
          </Typography>

          {hoverData.operator && (
            <Typography variant="caption" color="text.secondary">
              <strong>Operator:</strong> {hoverData.operator}
            </Typography>
          )}

          {hoverData.vendor && (
            <Typography variant="caption" color="text.secondary">
              <strong>Vendor:</strong> {hoverData.vendor}
            </Typography>
          )}
        </Box>
      </Paper>
    </Fade>
  )
}

export default HoverCard