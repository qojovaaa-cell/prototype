import { TextField as MuiTextField, type TextFieldProps } from '@mui/material';

const TextField = ({ sx, variant = "outlined", size = 'small', className, ...props }: TextFieldProps) => {

  const DEFAULT_STYLES = {
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#2e2f30ff',
      fontSize: '0.85rem',
      color: 'white',
      '& fieldset': { borderColor: '#6b7280' },
      '&:hover fieldset': { borderColor: '#9ca3af' },
      '&.Mui-focused fieldset': { borderColor: '#009bbb' },
    },
    '& .MuiInputBase-input::placeholder': {
      color: '#d1d5db',
      opacity: 1,
      fontSize: '0.85rem',
    },
    ...sx,
  }
  return (
    <MuiTextField
      variant={variant}
      size={size}
      sx={DEFAULT_STYLES}
      {...props}
    />
  )
}

export default TextField