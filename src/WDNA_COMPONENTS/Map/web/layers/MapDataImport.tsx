import { Button } from '@/lib/mui/Button'
import { Typography } from '@mui/material'
import Papa from 'papaparse';
import { CsvPointData } from '../common/types';

interface MapDataImportProps {
  setImportData: (data: CsvPointData) => void;
  setAddLayerOpen: (open: boolean) => void;
}

const MapDataImport = ({ setImportData, setAddLayerOpen }: MapDataImportProps) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    parseFile(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      parseFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const parseFile = (file: File) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const firstRow = results.data[0] as { label?: string } || {};
        const layerId = file.name.replace(/\.[^/.]+$/, '');
        setImportData({ layerId, label: firstRow.label || 'points', data: results.data as CsvPointData['data'] });
        setAddLayerOpen(false);
      },
    });
  };
  return (
    <div
      className='w-full h-[200px] p-3 flex flex-col items-center justify-center border border-gray-600 rounded'
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <Typography
        variant="subtitle1"
        sx={{
          color: 'gray',
          mb: 1,
          textAlign: 'center',
          width: '100%',
        }}
      >
        Drag & Drop your file here
        <br />
        or
      </Typography>
      <input
        type="file"
        accept=".json,.geojson, .csv"
        style={{ display: 'none' }}
        id="upload-file"
        onChange={handleFileChange}
      />
      <label htmlFor="upload-file" className='flex flex-col items-center justify-center cursor-pointer'>
        <Button variant="contained" component="span" sx={{ mb: 1 }}>
          Upload File
        </Button>
      </label>
      <Typography variant="caption" sx={{ color: 'gray', mt: 1 }}>
        Upload CSV, JSON, GeoJSON or saaved map Json
      </Typography>
    </div>
  )
}

export default MapDataImport