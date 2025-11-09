import { Alert, AlertColor, AlertTitle, Snackbar, SnackbarProps } from '@mui/material';

type ToastProps = {
  open: boolean;
  title: string;
  description: string;
  destructive?: boolean;
  variant?: AlertColor;
  sx?: object;
  vertical?: 'top' | 'bottom';
  horizontal?: 'left' | 'center' | 'right';
};
type CombinedToastProps = Omit<SnackbarProps, "title"> & ToastProps;

const Toast = ({
  vertical = 'top',
  horizontal = 'right',
  description,
  destructive,
  title,
  open,
  variant,
  sx,
  ...props
}: CombinedToastProps) => {

  const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
  }

  return (
    <Snackbar
      open={open}
      autoHideDuration={destructive ? 6000 : undefined}
      anchorOrigin={{ vertical, horizontal }}
      onClose={destructive ? handleClose : undefined}
      sx={{
        minWidth: '400px',
        maxWidth: '33vw',
      }}
      {...props}
    >
      <Alert
        severity={variant}
        onClose={destructive ? handleClose : undefined}
        variant='filled'
        sx={{
          width: "100%",
          fontSize: "0.875rem",
          "& .MuiAlertTitle-root": {
            fontWeight: "bold",
            fontSize: "0.875rem",
          }
        }}
      >
        <AlertTitle>{title}</AlertTitle>
        {description}
      </Alert>
    </Snackbar>
  )
}

export default Toast;